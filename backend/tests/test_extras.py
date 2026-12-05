from test_orders import order, stock


def test_invalid_phone_or_email_refuses_the_order(client):
    for change in [{"phone": "090123456"}, {"phone": "1901234567"}, {"phone": "09012345678"},
                   {"email": "an@example"}, {"email": "an example.com"}]:
        assert order(client, ("d09", 1), **change).status_code == 422, change
    assert client.get("/api/orders").json() == []


def test_cancelling_returns_stock_once(client):
    code = order(client, ("d09", 2)).json()["code"]
    url = f"/api/orders/{code}/status"
    assert client.put(url, json={"status": "Shipping"}).json()["status"] == "Shipping"
    assert stock(client, "d09") == 28
    assert client.put(url, json={"status": "Cancelled"}).status_code == 200
    assert stock(client, "d09") == 30
    for status in ["Cancelled", "New"]:
        assert client.put(url, json={"status": status}).status_code == 409
    assert stock(client, "d09") == 30


def test_overview_leaves_cancelled_orders_out_of_revenue(client):
    kept = order(client, ("d09", 1)).json()
    dropped = order(client, ("d01", 1)).json()
    client.put(f"/api/orders/{dropped['code']}/status", json={"status": "Cancelled"})
    seen = client.get("/api/overview").json()
    assert (seen["revenue"], seen["orders"]) == (kept["total"], 2)
    assert [p["id"] for p in seen["low_stock"]] == ["d03", "d04", "d06", "d08"]


def test_lookup_by_phone(client):
    code = order(client, ("d09", 1)).json()["code"]
    assert [o["code"] for o in client.get("/api/lookup", params={"phone": "0901234567"}).json()] == [code]
    assert client.get("/api/lookup", params={"phone": "0999999999"}).json() == []


def test_deleted_product_ids_are_not_reused_after_an_order(client):
    body = {"name": "Cable", "category": "phu-kien", "grade": "A", "price": 1000, "stock": 2}
    first = client.post("/api/products", json=body).json()["id"]
    order(client, (first, 1))
    assert client.delete(f"/api/products/{first}").status_code == 200
    assert client.delete(f"/api/products/{first}").status_code == 404
    assert client.post("/api/products", json=body).json()["id"] != first
