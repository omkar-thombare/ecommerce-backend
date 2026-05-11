import React from "react";
import { Link } from "react-router-dom";
import { FiFacebook, FiInstagram, FiMail, FiTwitter } from "react-icons/fi";
import logoDark from "../assets/logo-dark.svg";

function Footer() {
  return (
    <footer className="mt-16 bg-slate-950 text-slate-300">
      <div className="page-shell grid gap-10 py-12 md:grid-cols-[1.2fr_0.8fr_0.8fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <img src={logoDark} alt="CARTIFY" className="h-12 w-auto" />
          </div>
          <p className="mt-4 max-w-sm text-sm leading-6 text-slate-400">CARTIFY is a premium ecommerce experience for fast product discovery, secure Razorpay checkout, and reliable order tracking.</p>
          <div className="mt-5 flex gap-3">
            {[FiInstagram, FiTwitter, FiFacebook].map((Icon, index) => (
              <button key={index} className="grid h-10 w-10 place-items-center rounded-full bg-white/10 transition hover:bg-brand-600" aria-label="Social link"><Icon /></button>
            ))}
          </div>
        </div>
        <div>
          <h3 className="font-black text-white">Shop</h3>
          <div className="mt-4 grid gap-3 text-sm">
            <Link to="/products">Products</Link>
            <Link to="/cart">Cart</Link>
            <Link to="/checkout">Checkout</Link>
          </div>
        </div>
        <div>
          <h3 className="font-black text-white">Account</h3>
          <div className="mt-4 grid gap-3 text-sm">
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
            <Link to="/orders">Orders</Link>
          </div>
        </div>
        <div>
          <h3 className="font-black text-white">Newsletter</h3>
          <p className="mt-4 text-sm text-slate-400">Get fresh drops, deals and delivery updates.</p>
          <div className="mt-4 flex rounded-full bg-white p-1">
            <input className="min-w-0 flex-1 rounded-full px-4 text-sm text-slate-900 outline-none" placeholder="Email address" />
            <button className="grid h-10 w-10 place-items-center rounded-full bg-brand-600 text-white"><FiMail /></button>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-sm text-slate-500">Copyright 2026 CARTIFY. All rights reserved.</div>
    </footer>
  );
}

export default Footer;
