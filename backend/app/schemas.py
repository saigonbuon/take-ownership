"""Request bodies and their validation."""

from typing import Annotated, Literal

from pydantic import BaseModel, Field, StringConstraints, model_validator

from .db import SEED_DIR

Required = Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=500)]


def seed_images() -> list[str]:
    folder = SEED_DIR / "images"
    return sorted(f"images/{p.name}" for p in folder.iterdir() if p.suffix.lower() in {".jpg", ".jpeg", ".png", ".webp"})


class ProductIn(BaseModel):
    name: Required
    category: Literal["laptop", "dien-thoai", "may-tinh-bang", "phu-kien"]
    grade: Literal["A", "B", "C", "Parts"]
    battery: int | None = Field(default=None, ge=0, le=100)
    price: int = Field(ge=0, le=1_000_000_000_000)
    stock: int = Field(ge=0, le=1_000_000)
    description: str = Field(default="", max_length=2000)
    image: str | None = None

    @model_validator(mode="after")
    def check(self):
        if self.category == "phu-kien":
            self.battery = None
        elif self.battery is None:
            raise ValueError("Battery is required for laptops, phones and tablets")
        self.image = self.image or None
        if self.image and self.image not in seed_images():
            raise ValueError("Unknown photo")
        return self


class CartLine(BaseModel):
    product_id: str
    quantity: int = Field(ge=1, le=1_000_000)


class CartIn(BaseModel):
    lines: list[CartLine] = Field(max_length=200)


Phone = Annotated[str, StringConstraints(strip_whitespace=True, pattern=r"^0[0-9]{9}$")]
Email = Annotated[str, StringConstraints(strip_whitespace=True, max_length=200, pattern=r"^[^\s@]+@[^\s@]+\.[^\s@]+$")]


class StatusIn(BaseModel):
    status: Literal["New", "Shipping", "Completed", "Cancelled"]


class OrderIn(CartIn):
    name: Required
    phone: Phone
    email: Email
    address: Required
    lines: list[CartLine] = Field(min_length=1, max_length=200)
