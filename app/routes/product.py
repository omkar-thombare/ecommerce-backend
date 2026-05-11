from fastapi import APIRouter, HTTPException
from app.schemas.product import Product
from app.database import products_collection
from bson import ObjectId

router = APIRouter()

# ➕ ADD PRODUCT
@router.post("/add")
def add_product(product: Product):

    products_collection.insert_one(product.dict())

    return {"message": "Product added successfully"}


# 📦 GET ALL PRODUCTS
@router.get("/")
def get_products():

    products = list(products_collection.find({}))

    for product in products:
        product["_id"] = str(product["_id"])

    return products


@router.get("/{product_id}")
def get_product(product_id: str):

    if not ObjectId.is_valid(product_id):
        raise HTTPException(status_code=400, detail="Invalid product id")

    product = products_collection.find_one({"_id": ObjectId(product_id)})

    if not product:
        raise HTTPException(status_code=404, detail="Product not found")

    product["_id"] = str(product["_id"])
    return product
