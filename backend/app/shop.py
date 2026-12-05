"""Database operations for products, quotes and orders."""

import secrets
import string
from datetime import datetime, timezone

from sqlalchemy import Connection, delete, insert, select, update

from . import rules
from .db import order_lines, orders, products
from .schemas import CartLine, OrderIn, ProductIn


class OrderRefused(Exception):
    pass


def list_products(conn: Connection) -> list[dict]:
    return [dict(r) for r in conn.execute(select(products).order_by(products.c.id)).mappings()]


def get_product(conn: Connection, product_id: str) -> dict | None:
    row = conn.execute(select(products).where(products.c.id == product_id)).mappings().first()
    return dict(row) if row else None


def next_product_id(conn: Connection) -> str:
    # Order lines keep the ids of deleted products, so those are never handed out again.
    used = [*conn.execute(select(products.c.id)).scalars(), *conn.execute(select(order_lines.c.product_id)).scalars()]
    numbers = [int(i[1:]) for i in used if i[1:].isdigit()]
    return f"d{max(numbers, default=0) + 1:02d}"


def create_product(conn: Connection, body: ProductIn) -> dict:
    product_id = next_product_id(conn)
    conn.execute(insert(products).values(id=product_id, **body.model_dump()))
    return get_product(conn, product_id)


def update_product(conn: Connection, product_id: str, body: ProductIn) -> dict | None:
    conn.execute(update(products).where(products.c.id == product_id).values(**body.model_dump()))
    return get_product(conn, product_id)


def merge_lines(lines: list[CartLine]) -> dict[str, int]:
    merged: dict[str, int] = {}
    for line in lines:
        merged[line.product_id] = merged.get(line.product_id, 0) + line.quantity
    return merged


def quote(conn: Connection, lines: list[CartLine]) -> dict:
    """Price a cart from the database. Unknown products are left out."""
    items = []
    for product_id, quantity in merge_lines(lines).items():
        product = get_product(conn, product_id)
        if product:
            items.append({
                "product": product,
                "quantity": quantity,
                "line_total": product["price"] * quantity,
                "problem": rules.stock_problem(product["stock"], quantity),
            })
    sums = rules.totals([(i["product"]["price"], i["quantity"]) for i in items])
    return {"lines": items, "orderable": bool(items) and not any(i["problem"] for i in items), **sums}


def new_code() -> str:
    return "TO-" + "".join(secrets.choice(string.ascii_uppercase + string.digits) for _ in range(6))


def place_order(conn: Connection, body: OrderIn) -> dict:
    """Run inside one transaction: raising OrderRefused rolls back every stock change."""
    bought = []
    for product_id, quantity in merge_lines(body.lines).items():
        # The stock condition is part of the update, so two orders cannot oversell.
        taken = conn.execute(
            update(products)
            .where(products.c.id == product_id, products.c.stock >= quantity)
            .values(stock=products.c.stock - quantity)
        )
        product = get_product(conn, product_id)
        if not product:
            raise OrderRefused("A product in your cart no longer exists")
        if taken.rowcount != 1:
            raise OrderRefused(f"{product['name']}: {rules.stock_problem(product['stock'], quantity)}")
        bought.append((product, quantity))

    code = new_code()
    while get_order(conn, code):
        code = new_code()
    result = conn.execute(insert(orders).values(
        code=code, name=body.name, phone=body.phone, email=body.email, address=body.address,
        status="New", created_at=datetime.now(timezone.utc).isoformat(timespec="seconds"),
        **rules.totals([(p["price"], q) for p, q in bought]),
    ))
    order_id = result.inserted_primary_key[0]
    conn.execute(insert(order_lines), [
        {"order_id": order_id, "product_id": p["id"], "product_name": p["name"], "quantity": q, "unit_price": p["price"]}
        for p, q in bought
    ])
    return get_order(conn, code)


def with_lines(conn: Connection, order) -> dict:
    lines = conn.execute(
        select(order_lines).where(order_lines.c.order_id == order["id"]).order_by(order_lines.c.id)
    ).mappings()
    return {**order, "lines": [dict(line) for line in lines]}


def get_order(conn: Connection, code: str) -> dict | None:
    row = conn.execute(select(orders).where(orders.c.code == code)).mappings().first()
    return with_lines(conn, row) if row else None


def list_orders(conn: Connection) -> list[dict]:
    rows = conn.execute(select(orders).order_by(orders.c.created_at.desc(), orders.c.id.desc())).mappings().all()
    return [with_lines(conn, r) for r in rows]


def delete_product(conn: Connection, product_id: str) -> bool:
    return conn.execute(delete(products).where(products.c.id == product_id)).rowcount == 1


def change_status(conn: Connection, code: str, status: str) -> dict | None:
    """Cancelling returns the items to stock. A cancelled order stays cancelled."""
    changed = conn.execute(
        update(orders).where(orders.c.code == code, orders.c.status != "Cancelled").values(status=status)
    )
    order = get_order(conn, code)
    if order and changed.rowcount != 1:
        raise OrderRefused("A cancelled order cannot be changed")
    if order and status == "Cancelled":
        for line in order["lines"]:
            conn.execute(
                update(products)
                .where(products.c.id == line["product_id"])
                .values(stock=products.c.stock + line["quantity"])
            )
    return order


def orders_for_phone(conn: Connection, phone: str) -> list[dict]:
    return [o for o in list_orders(conn) if o["phone"] == phone.strip()]


def overview(conn: Connection) -> dict:
    all_orders = list_orders(conn)
    return {
        "revenue": rules.revenue([(o["status"], o["total"]) for o in all_orders]),
        "orders": len(all_orders),
        "low_stock": [p for p in list_products(conn) if p["stock"] <= rules.LOW_STOCK],
    }
