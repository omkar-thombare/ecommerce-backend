import React, { useCallback, useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { FiCreditCard, FiLock, FiMapPin, FiShield } from "react-icons/fi";
import api, { getApiError } from "../services/api";

function Checkout() {
  const [cart, setCart] = useState([]);
  const [isPaying, setIsPaying] = useState(false);

  const fetchCart = useCallback(async () => {
    const user_id = localStorage.getItem("user_id");

    if (!user_id) {
      setCart([]);
      return;
    }

    try {
      const res = await api.get(`/cart/${user_id}`);
      setCart(res.data);
    } catch (err) {
      toast.error(getApiError(err, "Unable to load checkout"));
    }
  }, []);

  useEffect(() => {
    fetchCart();
    window.addEventListener("cart-changed", fetchCart);
    return () => window.removeEventListener("cart-changed", fetchCart);
  }, [fetchCart]);

  const totalAmount = useMemo(() => cart.reduce((total, item) => total + Number(item.price) * Number(item.quantity), 0), [cart]);

  const verifyPayment = async (response) => {
    await api.post("/payment/verify", {
      razorpay_order_id: response.razorpay_order_id,
      razorpay_payment_id: response.razorpay_payment_id,
      razorpay_signature: response.razorpay_signature,
    });
  };

  const saveOrder = async (paymentId) => {
    const user_id = localStorage.getItem("user_id");

    await api.post("/order/create", {
      user_id,
      products: cart.map((item) => ({
        product_id: item.product_id,
        product_name: item.product_name,
        quantity: item.quantity,
        price: item.price,
      })),
      total_amount: totalAmount,
      payment_id: paymentId,
      payment_status: "paid",
      delivery_status: "processing",
    });
  };

  const handlePayment = async () => {
    if (!localStorage.getItem("token")) {
      toast.error("Please login before checkout");
      return;
    }

    if (cart.length === 0) {
      toast.error("Cart is empty");
      return;
    }

    if (!window.Razorpay) {
      toast.error("Razorpay script is not loaded. Refresh the page.");
      return;
    }

    try {
      setIsPaying(true);
      const orderRes = await api.post("/payment/create-order", { amount: totalAmount });
      const order = orderRes.data;
      const razorpay = new window.Razorpay({
        key: order.key,
        amount: order.amount,
        currency: order.currency,
        name: "CARTIFY",
        description: "Secure CARTIFY checkout",
        order_id: order.order_id,
        theme: { color: "#0891b2" },
        handler: async (response) => {
          try {
            await verifyPayment(response);
            await saveOrder(response.razorpay_payment_id);
            await fetchCart();
            window.dispatchEvent(new Event("cart-changed"));
            window.dispatchEvent(new Event("order-created"));
            toast.success("Payment successful. Order placed.");
          } catch (err) {
            toast.error(getApiError(err, "Order save failed"));
          }
        },
        modal: {
          ondismiss: () => toast("Payment popup closed"),
        },
      });
      razorpay.open();
    } catch (err) {
      toast.error(getApiError(err, "Payment failed"));
    } finally {
      setIsPaying(false);
    }
  };

  return (
    <section className="page-shell py-10">
      <h1 className="text-4xl font-black">Secure Checkout</h1>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]">
        <div className="space-y-5">
          <div className="glass-card p-6">
            <h2 className="flex items-center gap-2 text-2xl font-black"><FiMapPin /> Delivery Address</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <input className="input-field" placeholder="Full name" />
              <input className="input-field" placeholder="Mobile number" />
              <input className="input-field sm:col-span-2" placeholder="Street address" />
              <input className="input-field" placeholder="City" />
              <input className="input-field" placeholder="PIN code" />
            </div>
          </div>
          <div className="glass-card p-6">
            <h2 className="flex items-center gap-2 text-2xl font-black"><FiCreditCard /> Payment</h2>
            <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">You will pay with Razorpay test mode. Card, UPI, wallet and netbanking UI is handled securely by Razorpay.</p>
            <div className="mt-5 flex items-center gap-3 rounded-2xl bg-emerald-50 p-4 text-sm font-semibold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-200">
              <FiShield /> 100% secure payment verification
            </div>
          </div>
        </div>

        <aside className="h-fit rounded-3xl border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-2xl font-black">Order Summary</h2>
          <div className="mt-5 space-y-3">
            {cart.map((item) => (
              <div key={item.product_id} className="flex justify-between gap-4 text-sm">
                <span>{item.product_name} x {item.quantity}</span>
                <strong>Rs. {Number(item.price) * Number(item.quantity)}</strong>
              </div>
            ))}
          </div>
          <div className="mt-5 border-t border-slate-200 pt-5 dark:border-slate-800">
            <div className="flex justify-between text-xl font-black"><span>Total</span><span>Rs. {totalAmount}</span></div>
            <button onClick={handlePayment} disabled={isPaying || cart.length === 0} className="btn-primary mt-5 w-full">
              <FiLock /> {isPaying ? "Creating Order..." : "Pay with Razorpay"}
            </button>
          </div>
        </aside>
      </div>
    </section>
  );
}

export default Checkout;
