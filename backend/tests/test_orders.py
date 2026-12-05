from fastapi.testclient import TestClient

from app.main import create_app

CUSTOMER = {"name": "An", "phone": "0901234567", "email": "an@example.com", "address": "1 Le Loi"}


def order(client, *lines, **changes):
    body = {**CUSTOMER, "lines": [{"product_id": i, "quantity": q} for i, q in lines], **changes}
    return client.post("/api/orders", json=body)


def stock(client, product_id):
    return client.get(f"/api/products/{product_id}").json()["stock"]


def test_order_lowers_stock_and_appears_newest_first(client):
    first = order(client, ("d09", 2))
    assert first.status_code == 201
    saved = first.json()
    assert (saved["status"], saved["subtotal"], saved["shipping"], saved["total"]) == ("New", 380_000, 30_000, 410_000)
    assert saved["code"].startswith("TO-")
    assert saved["lines"][0]["unit_price"] == 190_000
    assert stock(client, "d09") == 28
    second = order(client, ("d01", 1)).json()
    assert [o["code"] for o in client.get("/api/orders").json()] == [second["code"], saved["code"]]
    assert client.get(f"/api/orders/{saved['code']}").json() == saved


def test_sold_out_and_over_stock_are_refused_without_changing_anything(client):
    assert order(client, ("d03", 1)).status_code == 409
    # The first line fits, the second does not: neither may be taken.
    assert order(client, ("d09", 1), ("d04", 4)).status_code == 409
    assert order(client, ("d04", 2), ("d04", 2)).status_code == 409
    assert order(client, ("nope", 1)).status_code == 409
    assert (stock(client, "d09"), stock(client, "d04")) == (30, 3)
    assert client.get("/api/orders").json() == []


def test_every_customer_field_is_required(client):
    for field in CUSTOMER:
        assert order(client, ("d09", 1), **{field: "  "}).status_code == 422
    assert order(client).status_code == 422
    assert order(client, ("d09", 0)).status_code == 422
    assert client.get("/api/orders").json() == []
    assert stock(client, "d09") == 30


def test_orders_survive_a_restart(db_file):
    with TestClient(create_app(db_file)) as client:
        code = order(client, ("d09", 1)).json()["code"]
    with TestClient(create_app(db_file)) as client:
        assert [o["code"] for o in client.get("/api/orders").json()] == [code]
        assert stock(client, "d09") == 29
