import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowRight, FiShield, FiTruck } from "react-icons/fi";

function Hero() {
  return (
    <section className="overflow-hidden bg-hero-glow py-16 text-white sm:py-20">
      <div className="page-shell grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur">CARTIFY launch sale is live</span>
          <h1 className="mt-6 max-w-3xl text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">A sharper way to shop premium products online.</h1>
          <p className="mt-5 max-w-2xl text-lg text-indigo-50">Discover mobiles, fashion, electronics and essentials with a polished storefront, secure Razorpay checkout, and order history that feels effortless.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/products" className="btn-primary bg-white text-slate-950 hover:bg-indigo-50">Shop CARTIFY <FiArrowRight /></Link>
            <Link to="/orders" className="btn-secondary border-white/30 bg-white/10 text-white hover:bg-white hover:text-slate-950">Track orders</Link>
          </div>
          <div className="mt-8 grid gap-3 text-sm text-indigo-50 sm:grid-cols-2">
            <span className="flex items-center gap-2"><FiTruck /> Fast delivery across India</span>
            <span className="flex items-center gap-2"><FiShield /> Razorpay secure payments</span>
          </div>
        </motion.div>
        <motion.div className="relative" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.1 }}>
          <div className="glass-card animate-float overflow-hidden p-3">
            <img className="h-[320px] w-full rounded-3xl object-cover sm:h-[420px]" src="https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?auto=format&fit=crop&w=1200&q=80" alt="Premium ecommerce shopping bags and products" />
          </div>
          <div className="absolute -bottom-5 left-5 rounded-2xl bg-white p-4 text-slate-950 shadow-lift">
            <p className="text-xs font-semibold text-slate-500">Today only</p>
            <p className="text-2xl font-black">Up to 45% off</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
