import React, { useCallback, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { FiLogOut, FiMail, FiShoppingBag, FiUser } from "react-icons/fi";
import api, { getApiError } from "../services/api";

function Profile() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  const fetchUser = useCallback(async () => {
    if (!localStorage.getItem("token")) {
      setUser(null);
      return;
    }

    try {
      const res = await api.get("/auth/me");
      setUser(res.data);
    } catch (err) {
      setUser(null);
      toast.error(getApiError(err, "Unable to load profile"));
    }
  }, []);

  useEffect(() => {
    fetchUser();
    window.addEventListener("auth-changed", fetchUser);
    return () => window.removeEventListener("auth-changed", fetchUser);
  }, [fetchUser]);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user_id");
    window.dispatchEvent(new Event("auth-changed"));
    window.dispatchEvent(new Event("cart-changed"));
    toast.success("Logged out");
    navigate("/");
  };

  if (!user) {
    return (
      <section className="page-shell py-16">
        <div className="glass-card mx-auto max-w-xl p-10 text-center">
          <FiUser className="mx-auto text-6xl text-brand-600" />
          <h1 className="mt-4 text-3xl font-black">Login to view profile</h1>
          <Link to="/login" className="btn-primary mt-6">Login</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="page-shell py-10">
      <div className="rounded-3xl bg-hero-glow p-8 text-white shadow-lift">
        <p className="text-sm font-bold uppercase tracking-wide text-cyan-100">My account</p>
        <h1 className="mt-3 text-4xl font-black">{user.name}</h1>
        <p className="mt-2 flex items-center gap-2 text-cyan-50"><FiMail /> {user.email}</p>
      </div>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        <Link to="/orders" className="glass-card p-6 transition hover:-translate-y-1">
          <FiShoppingBag className="text-3xl text-brand-600" />
          <h2 className="mt-4 text-xl font-black">Orders</h2>
          <p className="mt-2 text-sm text-slate-500">View history and delivery status.</p>
        </Link>
        <Link to="/cart" className="glass-card p-6 transition hover:-translate-y-1">
          <FiShoppingBag className="text-3xl text-brand-600" />
          <h2 className="mt-4 text-xl font-black">Cart</h2>
          <p className="mt-2 text-sm text-slate-500">Continue checkout from your cart.</p>
        </Link>
        <button onClick={logout} className="glass-card p-6 text-left transition hover:-translate-y-1">
          <FiLogOut className="text-3xl text-rose-600" />
          <h2 className="mt-4 text-xl font-black">Logout</h2>
          <p className="mt-2 text-sm text-slate-500">End this shopping session.</p>
        </button>
      </div>
    </section>
  );
}

export default Profile;
