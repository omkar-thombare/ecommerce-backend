import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { FiMinus, FiPlus, FiShoppingBag, FiTrash2 } from "react-icons/fi";
import api, { getApiError } from "../services/api";

function Cart() {
  const [cart, setCart] = useState([]);
  const [coupon, setCoupon] = useState("");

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
      toast.error(getApiError(err, "Unable to load cart"));
    }
  }, []);

  useEffect(() => {
    fetchCart();
    window.addEventListener("auth-changed", fetchCart);
    window.addEventListener("cart-changed", fetchCart);
    return () => {
      window.removeEventListener("auth-changed", fetchCart);
      window.removeEventListener("cart-changed", fetchCart);
    };
  }, [fetchCart]);

  const total = useMemo(() => cart.reduce((sum, item) => sum + Number(item.price) * Number(item.quantity), 0), [cart]);

  const removeItem = async (product_id) => {
    const user_id = localStorage.getItem("user_id");

    if (!user_id) {
      toast.error("Please login first");
      return;
    }

    try {
      await api.delete(`/cart/remove?user_id=${user_id}&product_id=${product_id}`);
      toast.success("Item removed");
      fetchCart();
      window.dispatchEvent(new Event("cart-changed"));
    } catch (err) {
      toast.error(getApiError(err, "Error removing item"));
    }
  };

  const changeQuantity = async (product_id, direction) => {
    const user_id = localStorage.getItem("user_id");
    const currentItem = cart.find((item) => item.product_id === product_id);
    const nextQuantity = Math.max(1, Number(currentItem.quantity) + direction);

    try {
      await api.put(`/cart/update?user_id=${user_id}&product_id=${product_id}&quantity=${nextQuantity}`);
      setCart((items) => items.map((item) => item.product_id === product_id ? { ...item, quantity: nextQuantity } : item));
      window.dispatchEvent(new Event("cart-changed"));
    } catch (err) {
      toast.error(getApiError(err, "Unable to update quantity"));
    }
  };

  return (
    <section className="page-shell py-10">
      <h1 className="text-4xl font-black text-slate-950 dark:text-white">Shopping Cart</h1>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
        <div className="space-y-4">
          {cart.length === 0 ? (
            <div className="glass-card grid min-h-96 place-items-center p-10 text-center">
              <div>
                <FiShoppingBag className="mx-auto text-6xl text-brand-600" />
                <h2 className="mt-4 text-2xl font-black">Your cart is empty</h2>
                <p className="mt-2 text-slate-500">Add premium products and come back for checkout.</p>
                <Link to="/products" className="btn-primary mt-6">Start shopping</Link>
              </div>
            </div>
          ) : cart.map((item) => (
            <article key={item.product_id} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div className="flex flex-col gap-5 sm:flex-row">
                <img className="h-32 w-full rounded-2xl object-cover sm:w-36" src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=80" alt={item.product_name} />
                <div className="flex-1">
                  <h3 className="text-xl font-black">{item.product_name}</h3>
                  <p className="mt-1 text-sm text-slate-500">Eligible for fast delivery and secure payment.</p>
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <div className="flex items-center rounded-full border border-slate-200 dark:border-slate-700">
                      <button onClick={() => changeQuantity(item.product_id, -1)} className="p-3"><FiMinus /></button>
                      <span className="px-3 font-bold">{item.quantity}</span>
                      <button onClick={() => changeQuantity(item.product_id, 1)} className="p-3"><FiPlus /></button>
                    </div>
                    <button onClick={() => removeItem(item.product_id)} className="inline-flex items-center gap-2 rounded-full bg-rose-50 px-4 py-2 text-sm font-bold text-rose-600"><FiTrash2 /> Remove</button>
                  </div>
                </div>
                <p className="text-2xl font-black">Rs. {Number(item.price) * Number(item.quantity)}</p>
              </div>
            </article>
          ))}
        </div>

        <aside className="h-fit rounded-3xl border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-2xl font-black">Price Summary</h2>
          <div className="mt-5 space-y-3 text-sm">
            <div className="flex justify-between"><span>Subtotal</span><strong>Rs. {total}</strong></div>
            <div className="flex justify-between"><span>Delivery</span><strong className="text-emerald-600">Free</strong></div>
            <div className="flex justify-between"><span>Platform fee</span><strong>Rs. 0</strong></div>
          </div>
          <div className="mt-5 flex gap-2">
            <input className="input-field" value={coupon} onChange={(e) => setCoupon(e.target.value)} placeholder="Coupon code" />
            <button onClick={() => toast.success("Coupon checked")} className="btn-secondary px-4">Apply</button>
          </div>
          <div className="mt-6 border-t border-slate-200 pt-5 dark:border-slate-800">
            <div className="flex justify-between text-xl font-black"><span>Total</span><span>Rs. {total}</span></div>
            <Link to="/checkout" className={`btn-primary mt-5 w-full ${cart.length === 0 ? "pointer-events-none opacity-50" : ""}`}>Proceed to Checkout</Link>
          </div>
        </aside>
      </div>
    </section>
  );
}

export default Cart;
