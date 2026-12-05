from app.rules import shipping_fee, stock_problem, totals


def test_shipping_is_charged_below_500000():
    assert shipping_fee(499_999) == 30_000


def test_shipping_is_free_from_500000():
    assert shipping_fee(500_000) == 0
    assert shipping_fee(14_900_000) == 0


def test_total_is_subtotal_plus_shipping():
    assert totals([(190_000, 2)]) == {"subtotal": 380_000, "shipping": 30_000, "total": 410_000}
    assert totals([(190_000, 3)]) == {"subtotal": 570_000, "shipping": 0, "total": 570_000}
    assert totals([]) == {"subtotal": 0, "shipping": 0, "total": 0}


def test_stock_rule():
    assert stock_problem(0, 1) == "Sold out"
    assert stock_problem(3, 4) == "Only 3 in stock"
    assert stock_problem(3, 3) is None
