import json

from app.db import SEED_FILE


def test_new_database_has_the_sample_devices_unchanged(client):
    assert client.get("/api/products").json() == json.loads(SEED_FILE.read_text(encoding="utf-8"))["products"]
    assert client.get("/api/orders").json() == []


def test_photos_are_served(client):
    for product in client.get("/api/products").json():
        assert client.get("/" + product["image"]).status_code == 200
