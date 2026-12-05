"""JSON API and product photos."""

from contextlib import asynccontextmanager
from pathlib import Path

from fastapi import FastAPI, HTTPException, Request
from fastapi.staticfiles import StaticFiles

from . import shop
from .db import SEED_DIR, init_db, make_engine
from .schemas import CartIn, OrderIn, ProductIn, StatusIn, seed_images


def create_app(path: Path | None = None) -> FastAPI:
    @asynccontextmanager
    async def lifespan(app: FastAPI):
        app.state.engine = make_engine(path)
        init_db(app.state.engine)
        yield
        app.state.engine.dispose()

    app = FastAPI(title="Take Ownership", lifespan=lifespan)

    def tx(request: Request):
        return request.app.state.engine.begin()

    def found(item, what: str):
        if not item:
            raise HTTPException(404, f"{what} not found")
        return item

    @app.get("/api/products")
    def products(request: Request):
        with tx(request) as conn:
            return shop.list_products(conn)

    @app.get("/api/products/{product_id}")
    def product(product_id: str, request: Request):
        with tx(request) as conn:
            return found(shop.get_product(conn, product_id), "Product")

    @app.post("/api/products", status_code=201)
    def add_product(body: ProductIn, request: Request):
        with tx(request) as conn:
            return shop.create_product(conn, body)

    @app.put("/api/products/{product_id}")
    def edit_product(product_id: str, body: ProductIn, request: Request):
        with tx(request) as conn:
            return found(shop.update_product(conn, product_id, body), "Product")

    @app.delete("/api/products/{product_id}")
    def remove_product(product_id: str, request: Request):
        with tx(request) as conn:
            return found(shop.delete_product(conn, product_id), "Product")

    @app.get("/api/images")
    def images():
        return seed_images()

    @app.post("/api/quote")
    def quote(body: CartIn, request: Request):
        with tx(request) as conn:
            return shop.quote(conn, body.lines)

    @app.post("/api/orders", status_code=201)
    def add_order(body: OrderIn, request: Request):
        try:
            with tx(request) as conn:
                return shop.place_order(conn, body)
        except shop.OrderRefused as refusal:
            raise HTTPException(409, str(refusal)) from refusal

    @app.get("/api/orders")
    def all_orders(request: Request):
        with tx(request) as conn:
            return shop.list_orders(conn)

    @app.get("/api/orders/{code}")
    def one_order(code: str, request: Request):
        with tx(request) as conn:
            return found(shop.get_order(conn, code), "Order")

    @app.put("/api/orders/{code}/status")
    def order_status(code: str, body: StatusIn, request: Request):
        try:
            with tx(request) as conn:
                return found(shop.change_status(conn, code, body.status), "Order")
        except shop.OrderRefused as refusal:
            raise HTTPException(409, str(refusal)) from refusal

    @app.get("/api/lookup")
    def lookup(phone: str, request: Request):
        with tx(request) as conn:
            return shop.orders_for_phone(conn, phone)

    @app.get("/api/overview")
    def overview(request: Request):
        with tx(request) as conn:
            return shop.overview(conn)

    app.mount("/images", StaticFiles(directory=SEED_DIR / "images"), name="images")
    return app


app = create_app()
