import React, { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import { FcGoogle } from "react-icons/fc";
import { FiGithub, FiLock, FiMail, FiUser } from "react-icons/fi";
import api, { getApiError } from "../services/api";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const strength = useMemo(() => {
    let score = 0;
    if (password.length >= 6) score += 1;
    if (/[A-Z]/.test(password)) score += 1;
    if (/[0-9]/.test(password)) score += 1;
    return score;
  }, [password]);

  const handleRegister = async (e) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !password.trim()) {
      toast.error("Please fill name, email and password");
      return;
    }

    try {
      setLoading(true);
      await api.post("/auth/register", {
        name: name.trim(),
        email: email.trim(),
        password,
      });

      toast.success("Account created. Please login.");
      navigate("/login");
    } catch (err) {
      toast.error(getApiError(err, "Registration failed"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-[calc(100vh-80px)] bg-gradient-to-br from-slate-100 via-indigo-50 to-purple-50 py-12 dark:from-slate-950 dark:via-slate-900 dark:to-indigo-950">
      <div className="page-shell grid items-center gap-10 lg:grid-cols-2">
        <motion.form onSubmit={handleRegister} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="glass-card mx-auto w-full max-w-md p-8">
          <h2 className="text-3xl font-black text-slate-950 dark:text-white">Create account</h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Join CARTIFY and start shopping beautifully.</p>
          <div className="mt-6 grid grid-cols-2 gap-3">
            <button type="button" className="btn-secondary"><FcGoogle /> Google</button>
            <button type="button" className="btn-secondary"><FiGithub /> GitHub</button>
          </div>
          <label className="mt-6 block">
            <span className="mb-2 block text-sm font-bold">Name</span>
            <div className="relative"><FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" /><input className="input-field pl-11" value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" /></div>
          </label>
          <label className="mt-4 block">
            <span className="mb-2 block text-sm font-bold">Email</span>
            <div className="relative"><FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" /><input className="input-field pl-11" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" /></div>
          </label>
          <label className="mt-4 block">
            <span className="mb-2 block text-sm font-bold">Password</span>
            <div className="relative"><FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" /><input className="input-field pl-11" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Create password" /></div>
          </label>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {[1, 2, 3].map((item) => <span key={item} className={`h-2 rounded-full ${strength >= item ? "bg-brand-600" : "bg-slate-200 dark:bg-slate-700"}`} />)}
          </div>
          <button className="btn-primary mt-7 w-full" disabled={loading}>{loading ? "Creating..." : "Register"}</button>
          <p className="mt-5 text-center text-sm text-slate-500">Already have an account? <Link to="/login" className="font-bold text-brand-700">Login</Link></p>
        </motion.form>
        <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} className="hidden lg:block">
          <img className="rounded-3xl shadow-lift" src="https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=1200&q=80" alt="Fashion ecommerce shopping" />
        </motion.div>
      </div>
    </section>
  );
}

export default Register;
