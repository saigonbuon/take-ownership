def quote(client, *lines):
    body = {"lines": [{"product_id": i, "quantity": q} for i, q in lines]}
    return client.post("/api/quote", json=body).json()


def test_quote_prices_from_the_database_with_shipping(client):
    small = quote(client, ("d09", 2))
    assert (small["subtotal"], small["shipping"], small["total"]) == (380_000, 30_000, 410_000)
    large = quote(client, ("d09", 3))
    assert (large["subtotal"], large["shipping"], large["total"]) == (570_000, 0, 570_000)


def test_quote_flags_sold_out_and_too_many(client):
    assert quote(client, ("d03", 1))["lines"][0]["problem"] == "Sold out"
    over = quote(client, ("d04", 2), ("d04", 2))
    assert over["lines"][0]["problem"] == "Only 3 in stock"
    assert over["orderable"] is False
