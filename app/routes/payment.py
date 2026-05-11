from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
import razorpay

router = APIRouter()

# Razorpay test keys.
# Replace these with your own keys from the Razorpay Dashboard before real use.
RAZORPAY_KEY_ID = "rzp_test_SkTK90NMypa2T4"
RAZORPAY_KEY_SECRET = "ta0Vxgv8dER1OpNdCLrZEriR"

client = razorpay.Client(auth=(RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET))


class CreateOrderRequest(BaseModel):
    amount: float


class VerifyPaymentRequest(BaseModel):
    razorpay_order_id: str
    razorpay_payment_id: str
    razorpay_signature: str


@router.post("/create-order")
def create_order(payment: CreateOrderRequest):
    if payment.amount <= 0:
        raise HTTPException(status_code=400, detail="Amount must be greater than 0")

    amount_in_paisa = int(payment.amount * 100)

    try:
        order = client.order.create({
            "amount": amount_in_paisa,
            "currency": "INR",
            "payment_capture": 1,
        })
    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"Unable to create Razorpay order: {exc}")

    return {
        "key": RAZORPAY_KEY_ID,
        "order_id": order["id"],
        "amount": order["amount"],
        "currency": order["currency"],
        "receipt": order.get("receipt"),
        "status": order["status"],
    }


@router.post("/verify")
def verify_payment(payment: VerifyPaymentRequest):
    try:
        client.utility.verify_payment_signature({
            "razorpay_order_id": payment.razorpay_order_id,
            "razorpay_payment_id": payment.razorpay_payment_id,
            "razorpay_signature": payment.razorpay_signature,
        })
    except Exception:
        raise HTTPException(status_code=400, detail="Payment verification failed")

    return {"message": "Payment verified successfully"}
