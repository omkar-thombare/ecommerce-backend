import React, { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FiCheckCircle, FiPackage, FiTruck } from "react-icons/fi";
import api, { getApiError } from "../services/api";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchOrders = useCallback(async () => {
    const user_id = localStorage.getItem("user_id");

    if (!user_id || !localStorage.getItem("token")) {
      setOrders([]);
      return;
    }

    try {
      setLoading(true);
      const res = await api.get(`/order/${user_id}`);
      setOrders(res.data);
    } catch (err) {
      toast.error(getApiError(err, "Unable to load orders"));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchOrders();
    window.addEventListener("auth-changed", fetchOrders);
    window.addEventListener("order-created", fetchOrders);
    return () => {
      window.removeEventListener("auth-changed", fetchOrders);
      window.removeEventListener("order-created", fetchOrders);
    };
  }, [fetchOrders]);

  return (
    <section className="page-shell py-10">
      <h1 className="text-4xl font-black">Order History</h1>
      <p className="mt-2 text-slate-500 dark:text-slate-400">Track your payments, products and delivery progress.</p>
      {loading ? (
        <div className="mt-8 grid gap-5 md:grid-cols-2">{[1, 2, 3, 4].map((item) => <div key={item} className="skeleton h-64" />)}</div>
      ) : orders.length === 0 ? (
        <div className="glass-card mt-8 p-10 text-center">
          <FiPackage className="mx-auto text-6xl text-brand-600" />
          <h2 className="mt-4 text-2xl font-black">No orders yet</h2>
          <p className="mt-2 text-slate-500">Your completed Razorpay orders will appear here.</p>
        </div>
      ) : (
        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          {orders.map((order) => (
            <article key={order._id} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase text-slate-400">Order #{order._id.slice(-8)}</p>
                  <h2 className="mt-1 text-2xl font-black">Rs. {order.total_amount}</h2>
                  <p className="mt-1 text-sm text-slate-500">{new Date(order.order_date).toLocaleString()}</p>
                </div>
                <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-black text-emerald-700 dark:bg-emerald-950 dark:text-emerald-200">Payment: {order.payment_status}</span>
              </div>
              <div className="mt-5 space-y-3">
                {order.products.map((product) => (
                  <div key={`${order._id}-${product.product_id}`} className="flex items-center gap-4 rounded-2xl bg-slate-50 p-3 dark:bg-slate-950">
                    <img className="h-16 w-16 rounded-xl object-cover" src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=300&q=80" alt={product.product_name} />
                    <div className="flex-1">
                      <p className="font-black">{product.product_name}</p>
                      <p className="text-sm text-slate-500">Qty {product.quantity} | Rs. {product.price}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 grid grid-cols-3 gap-2 text-center text-xs font-bold">
                <div className="rounded-2xl bg-brand-50 p-3 text-brand-700 dark:bg-brand-900/40 dark:text-brand-100"><FiCheckCircle className="mx-auto mb-1" /> Paid</div>
                <div className="rounded-2xl bg-amber-50 p-3 text-amber-700 dark:bg-amber-950 dark:text-amber-100"><FiPackage className="mx-auto mb-1" /> Packed</div>
                <div className="rounded-2xl bg-slate-100 p-3 text-slate-600 dark:bg-slate-800 dark:text-slate-200"><FiTruck className="mx-auto mb-1" /> {order.delivery_status}</div>
              </div>
              <p className="mt-5 text-sm text-slate-500">Payment ID: {order.payment_id}</p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default Orders;
