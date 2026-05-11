from pydantic import BaseModel
from typing import List


class OrderProduct(BaseModel):
    product_id: str
    product_name: str
    quantity: int
    price: float


class OrderCreate(BaseModel):
    user_id: str
    products: List[OrderProduct]
    total_amount: float
    payment_id: str
    payment_status: str = "paid"
    delivery_status: str = "processing"
