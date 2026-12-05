from app.db import make_engine, reset_db

from test_orders import order


def test_seed_restores_the_sample_devices_and_deletes_orders(client, db_file):
    before = client.get("/api/products").json()
    assert order(client, ("d09", 2)).status_code == 201
    reset_db(make_engine(db_file))
    assert client.get("/api/products").json() == before
    assert client.get("/api/orders").json() == []
