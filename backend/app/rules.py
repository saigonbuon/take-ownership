"""Shipping and stock rules. This is the only place they are defined."""

FREE_SHIPPING_FROM = 500_000
SHIPPING_FEE = 30_000


def shipping_fee(subtotal: int) -> int:
    return 0 if subtotal >= FREE_SHIPPING_FROM else SHIPPING_FEE


def totals(lines: list[tuple[int, int]]) -> dict[str, int]:
    """Totals for (unit_price, quantity) pairs. An empty cart costs nothing."""
    subtotal = sum(price * quantity for price, quantity in lines)
    shipping = shipping_fee(subtotal) if lines else 0
    return {"subtotal": subtotal, "shipping": shipping, "total": subtotal + shipping}


LOW_STOCK = 3


def revenue(orders: list[tuple[str, int]]) -> int:
    """Sum of (status, total) pairs, leaving out cancelled orders."""
    return sum(total for status, total in orders if status != "Cancelled")


def stock_problem(stock: int, quantity: int) -> str | None:
    """Why this quantity cannot be bought, or None when it can."""
    if stock <= 0:
        return "Sold out"
    if quantity > stock:
        return f"Only {stock} in stock"
    return None
