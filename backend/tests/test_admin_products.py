NEW = {"name": "Test phone", "category": "dien-thoai", "grade": "C", "battery": 70, "price": 2_000_000, "stock": 1}


def test_add_a_product_without_a_photo_then_edit_it(client):
    created = client.post("/api/products", json=NEW)
    assert created.status_code == 201
    product = created.json()
    assert (product["id"], product["image"]) == ("d11", None)
    changed = {**NEW, "grade": "B", "battery": 81, "image": "images/pixel-6.jpg"}
    assert client.put("/api/products/d11", json=changed).status_code == 200
    shown = client.get("/api/products/d11").json()
    assert (shown["grade"], shown["battery"], shown["image"]) == ("B", 81, "images/pixel-6.jpg")


def test_accessories_have_no_battery(client):
    created = client.post("/api/products", json={**NEW, "category": "phu-kien"})
    assert created.json()["battery"] is None


def test_invalid_products_are_rejected(client):
    for change in [{"battery": None}, {"battery": 101}, {"battery": 50.5}, {"grade": "D"}, {"category": "tv"},
                   {"price": -1}, {"stock": -1}, {"name": " "}, {"image": "../secret.jpg"}]:
        assert client.post("/api/products", json={**NEW, **change}).status_code == 422, change
    assert len(client.get("/api/products").json()) == 10
    assert client.put("/api/products/nope", json=NEW).status_code == 404
