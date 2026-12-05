"""SQLite schema, connection and seed loading (SQLAlchemy Core)."""

import json
import os
from pathlib import Path

from sqlalchemy import (
    Column, Engine, ForeignKey, Integer, MetaData, String, Table, create_engine, insert, inspect,
)

ROOT = Path(__file__).resolve().parents[2]
SEED_DIR = ROOT / "seed"
SEED_FILE = SEED_DIR / "seed-products.json"

metadata = MetaData()

products = Table(
    "products", metadata,
    Column("id", String, primary_key=True),
    Column("name", String, nullable=False),
    Column("category", String, nullable=False),
    Column("grade", String, nullable=False),
    Column("battery", Integer),
    Column("price", Integer, nullable=False),
    Column("stock", Integer, nullable=False),
    Column("description", String, nullable=False, default=""),
    Column("image", String),
)

orders = Table(
    "orders", metadata,
    Column("id", Integer, primary_key=True, autoincrement=True),
    Column("code", String, nullable=False, unique=True),
    Column("name", String, nullable=False),
    Column("phone", String, nullable=False),
    Column("email", String, nullable=False),
    Column("address", String, nullable=False),
    Column("subtotal", Integer, nullable=False),
    Column("shipping", Integer, nullable=False),
    Column("total", Integer, nullable=False),
    Column("status", String, nullable=False),
    Column("created_at", String, nullable=False),
)

order_lines = Table(
    "order_lines", metadata,
    Column("id", Integer, primary_key=True, autoincrement=True),
    Column("order_id", Integer, ForeignKey("orders.id"), nullable=False),
    Column("product_id", String, nullable=False),
    Column("product_name", String, nullable=False),
    Column("quantity", Integer, nullable=False),
    Column("unit_price", Integer, nullable=False),
)


def db_path() -> Path:
    return Path(os.environ.get("SHOP_DB") or ROOT / "shop.db")


def make_engine(path: Path | None = None) -> Engine:
    return create_engine(f"sqlite:///{path or db_path()}", connect_args={"check_same_thread": False})


def load_seed(engine: Engine) -> None:
    data = json.loads(SEED_FILE.read_text(encoding="utf-8"))
    with engine.begin() as conn:
        conn.execute(insert(products), data["products"])


def init_db(engine: Engine) -> None:
    """Create the tables; a database without them also gets the sample devices."""
    is_new = not inspect(engine).has_table("products")
    metadata.create_all(engine)
    if is_new:
        load_seed(engine)


def reset_db(engine: Engine) -> None:
    """Back to the sample data, with no orders."""
    metadata.drop_all(engine)
    init_db(engine)
