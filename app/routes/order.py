from datetime import datetime

from bson import ObjectId
from fastapi import APIRouter, Depends, HTTPException

from app.database import cart_collection, orders_collection
from app.routes.auth import get_current_user
from app.schemas.order import OrderCreate

router = APIRouter()


def serialize_order(order):
    order["_id"] = str(order["_id"])
    return order


def ensure_current_user(requested_user_id: str, current_user: dict):
    token_user_id = current_user.get("user_id")

    if not token_user_id:
        raise HTTPException(status_code=401, detail="Invalid token")

    if requested_user_id != token_user_id:
        raise HTTPException(status_code=403, detail="You can only access your own orders")


@router.post("/create")
def create_order(order: OrderCreate, current_user=Depends(get_current_user)):
    ensure_current_user(order.user_id, current_user)

    if not order.products:
        raise HTTPException(status_code=400, detail="Order must contain at least one product")

    order_data = {
        "user_id": order.user_id,
        "products": [product.dict() for product in order.products],
        "total_amount": order.total_amount,
        "payment_id": order.payment_id,
        "order_date": datetime.utcnow(),
        "payment_status": order.payment_status,
        "delivery_status": order.delivery_status,
    }

    result = orders_collection.insert_one(order_data)

    # After payment and order creation, remove purchased items from the cart.
    cart_collection.delete_many({"user_id": order.user_id})

    return {
        "message": "Order created successfully",
        "order_id": str(result.inserted_id),
    }


@router.get("/{user_id}")
def get_orders(user_id: str, current_user=Depends(get_current_user)):
    ensure_current_user(user_id, current_user)

    orders = list(
        orders_collection.find({"user_id": user_id}).sort("order_date", -1)
    )

    return [serialize_order(order) for order in orders]


@router.delete("/delete/{order_id}")
def delete_order(order_id: str, current_user=Depends(get_current_user)):
    if not ObjectId.is_valid(order_id):
        raise HTTPException(status_code=400, detail="Invalid order id")

    existing_order = orders_collection.find_one({"_id": ObjectId(order_id)})

    if not existing_order:
        raise HTTPException(status_code=404, detail="Order not found")

    ensure_current_user(existing_order["user_id"], current_user)

    orders_collection.delete_one({"_id": ObjectId(order_id)})

    return {"message": "Order deleted successfully"}
