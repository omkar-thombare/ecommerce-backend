from pydantic import BaseModel

class CartItem(BaseModel):
    user_id: str
    product_id: str
    quantity: int
    product_name: str   # ✅ ADD
    price: float        # ✅ ADD