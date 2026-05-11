import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import { FiLock, FiMail } from "react-icons/fi";
import api, { getApiError } from "../services/api";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      toast.error("Please fill email and password");
      return;
    }

    try {
      setLoading(true);
      const res = await api.post("/auth/login", {
        email: email.trim(),
        password,
      });

      localStorage.setItem("token", res.data.access_token);
      localStorage.setItem("user_id", res.data.user_id);
      localStorage.setItem("remember", remember ? "true" : "false");
      window.dispatchEvent(new Event("auth-changed"));
      toast.success("Welcome back");
      navigate("/products");
    } catch (err) {
      toast.error(getApiError(err, "Login failed"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-[calc(100vh-80px)] bg-hero-glow py-12">
      <div className="page-shell grid items-center gap-10 lg:grid-cols-2">
        <motion.div initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} className="hidden text-white lg:block">
          <p className="text-sm font-bold uppercase tracking-wide text-indigo-100">Secure CARTIFY account</p>
          <h1 className="mt-4 text-5xl font-black leading-tight">Log in to continue your cart, checkout and orders.</h1>
          <p className="mt-5 max-w-xl text-lg text-indigo-50">Access saved carts, Razorpay checkout, delivery updates and complete order history from one premium CARTIFY dashboard.</p>
        </motion.div>
        <motion.form onSubmit={handleLogin} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="glass-card mx-auto w-full max-w-md p-8">
          <h2 className="text-3xl font-black text-slate-950 dark:text-white">Login</h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Enter your credentials to shop faster.</p>
          <label className="mt-7 block">
            <span className="mb-2 block text-sm font-bold">Email</span>
            <div className="relative">
              <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input className="input-field pl-11" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
            </div>
          </label>
          <label className="mt-4 block">
            <span className="mb-2 block text-sm font-bold">Password</span>
            <div className="relative">
              <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input className="input-field pl-11" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" />
            </div>
          </label>
          <div className="mt-4 flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
              <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="accent-brand-600" /> Remember me
            </label>
            <Link to="/register" className="font-bold text-brand-700">Create account</Link>
          </div>
          <button className="btn-primary mt-7 w-full" disabled={loading}>{loading ? "Signing in..." : "Login"}</button>
        </motion.form>
      </div>
    </section>
  );
}

export default Login;
