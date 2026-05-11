from fastapi import APIRouter, HTTPException
from app.schemas.cart import CartItem
from app.database import cart_collection

router = APIRouter()


@router.post("/add")
def add_to_cart(item: CartItem):
    existing_item = cart_collection.find_one({
        "user_id": item.user_id,
        "product_id": item.product_id
    })

    if existing_item:
        cart_collection.update_one(
            {"_id": existing_item["_id"]},
            {"$inc": {"quantity": item.quantity}}
        )
    else:
        cart_collection.insert_one({
            "user_id": item.user_id,
            "product_id": item.product_id,
            "quantity": item.quantity,
            "product_name": item.product_name,
            "price": item.price
        })

    return {"message": "Item added to cart"}


@router.put("/update")
def update_item_quantity(user_id: str, product_id: str, quantity: int):
    if quantity < 1:
        raise HTTPException(status_code=400, detail="Quantity must be at least 1")

    result = cart_collection.update_one(
        {
            "user_id": user_id,
            "product_id": product_id
        },
        {"$set": {"quantity": quantity}}
    )

    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Item not found")

    return {"message": "Cart item updated"}


@router.get("/{user_id}")
def get_cart(user_id: str):
    cart = list(cart_collection.find(
        {"user_id": user_id},
        {"_id": 0}
    ))

    return cart


@router.delete("/remove")
def remove_item(user_id: str, product_id: str):
    result = cart_collection.delete_one({
        "user_id": user_id,
        "product_id": product_id
    })

    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Item not found")

    return {"message": "Item removed"}
