from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes import auth, product, cart, order, payment

app = FastAPI()

# ✅ CORS CONFIG (VERY IMPORTANT)
origins = [
    "http://localhost:3000",
    "http://127.0.0.1:3000"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 🔐 AUTH ROUTES
app.include_router(auth.router, prefix="/auth", tags=["Auth"])

# 📦 PRODUCT ROUTES
app.include_router(product.router, prefix="/product", tags=["Product"])

# 🛒 CART ROUTES
app.include_router(cart.router, prefix="/cart", tags=["Cart"])

# 📦 ORDER ROUTES
app.include_router(order.router, prefix="/order", tags=["Order"])

# 💳 PAYMENT ROUTES
app.include_router(payment.router, prefix="/payment", tags=["Payment"])

# 🏠 HOME ROUTE
@app.get("/")
def home():
    return {"message": "Backend Running 🚀"}