import React, { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { FiHeart, FiMenu, FiMoon, FiSearch, FiShoppingCart, FiSun, FiUser, FiX } from "react-icons/fi";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../hooks/useAuth";
import api from "../services/api";
import logo from "../assets/logo.svg";
import logoIcon from "../assets/logo-icon.svg";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [search, setSearch] = useState("");
  const { theme, toggleTheme } = useTheme();
  const { isLoggedIn, user_id } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const fetchCartCount = async () => {
      if (!user_id) {
        setCartCount(0);
        return;
      }

      try {
        const res = await api.get(`/cart/${user_id}`);
        setCartCount(res.data.length);
      } catch {
        setCartCount(0);
      }
    };

    fetchCartCount();
    window.addEventListener("cart-changed", fetchCartCount);
    window.addEventListener("auth-changed", fetchCartCount);
    return () => {
      window.removeEventListener("cart-changed", fetchCartCount);
      window.removeEventListener("auth-changed", fetchCartCount);
    };
  }, [user_id]);

  const navClass = ({ isActive }) =>
    `text-sm font-semibold transition ${isActive ? "text-brand-600 dark:text-brand-100" : "text-slate-600 hover:text-brand-700 dark:text-slate-300 dark:hover:text-white"}`;

  const submitSearch = (e) => {
    e.preventDefault();
    navigate(`/products${search.trim() ? `?search=${encodeURIComponent(search.trim())}` : ""}`);
    setMenuOpen(false);
  };

  return (
    <header className={`sticky top-0 z-50 transition ${scrolled ? "bg-white/90 shadow-soft backdrop-blur-xl dark:bg-slate-950/90" : "bg-white dark:bg-slate-950"}`}>
      <div className="page-shell">
        <div className="flex h-20 items-center gap-4">
          <Link to="/" className="flex items-center gap-3">
            <img src={logoIcon} alt="CARTIFY icon" className="h-11 w-11 drop-shadow-sm sm:hidden" />
            <img src={logo} alt="CARTIFY" className="hidden h-11 w-auto sm:block dark:hidden" />
            <img src={logoIcon} alt="CARTIFY" className="hidden h-11 w-11 sm:dark:block lg:dark:hidden" />
            <span className="hidden text-xl font-black tracking-tight text-white lg:dark:block">CARTIFY</span>
          </Link>

          <form onSubmit={submitSearch} className="hidden flex-1 items-center rounded-full border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-900 md:flex">
            <select className="mr-2 bg-transparent text-sm font-semibold text-slate-600 outline-none dark:text-slate-300">
              <option>All</option>
              <option>Electronics</option>
              <option>Fashion</option>
              <option>Mobiles</option>
            </select>
            <input value={search} onChange={(e) => setSearch(e.target.value)} className="flex-1 bg-transparent text-sm outline-none dark:text-white" placeholder="Search for products, brands and more" />
            <button className="rounded-full bg-gradient-to-br from-brand-600 to-royal-600 p-2 text-white transition hover:scale-105" aria-label="Search">
              <FiSearch />
            </button>
          </form>

          <nav className="hidden items-center gap-6 lg:flex">
            <NavLink to="/" className={navClass}>Home</NavLink>
            <NavLink to="/products" className={navClass}>Products</NavLink>
            <NavLink to="/orders" className={navClass}>Orders</NavLink>
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <button onClick={toggleTheme} className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 text-slate-700 transition hover:bg-slate-100 dark:border-slate-800 dark:text-slate-200 dark:hover:bg-slate-900" aria-label="Toggle theme">
              {theme === "dark" ? <FiSun /> : <FiMoon />}
            </button>
            <button className="hidden h-10 w-10 place-items-center rounded-full border border-slate-200 text-slate-700 transition hover:bg-slate-100 dark:border-slate-800 dark:text-slate-200 dark:hover:bg-slate-900 sm:grid" aria-label="Wishlist">
              <FiHeart />
            </button>
            <Link to="/cart" className="relative grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-brand-600 to-royal-600 text-white shadow-soft transition hover:scale-105" aria-label="Cart">
              <FiShoppingCart />
              <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-gold px-1 text-xs font-bold text-white">{cartCount}</span>
            </Link>
            <Link to={isLoggedIn ? "/profile" : "/login"} className="hidden items-center gap-2 rounded-full bg-slate-950 px-4 py-2 text-sm font-bold text-white transition hover:bg-brand-700 dark:bg-white dark:text-slate-950 dark:hover:bg-brand-100 sm:flex">
              <FiUser /> {isLoggedIn ? "Profile" : "Login"}
            </Link>
            <button onClick={() => setMenuOpen((value) => !value)} className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 dark:border-slate-800 lg:hidden" aria-label="Menu">
              {menuOpen ? <FiX /> : <FiMenu />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="space-y-4 border-t border-slate-100 py-4 dark:border-slate-800 lg:hidden">
            <form onSubmit={submitSearch} className="flex items-center rounded-2xl bg-slate-100 px-3 py-2 dark:bg-slate-900">
              <input value={search} onChange={(e) => setSearch(e.target.value)} className="flex-1 bg-transparent text-sm outline-none dark:text-white" placeholder="Search products" />
              <button className="text-brand-600"><FiSearch /></button>
            </form>
            <div className="grid gap-3">
              <NavLink to="/" onClick={() => setMenuOpen(false)} className={navClass}>Home</NavLink>
              <NavLink to="/products" onClick={() => setMenuOpen(false)} className={navClass}>Products</NavLink>
              <NavLink to="/orders" onClick={() => setMenuOpen(false)} className={navClass}>Orders</NavLink>
              <NavLink to={isLoggedIn ? "/profile" : "/login"} onClick={() => setMenuOpen(false)} className={navClass}>{isLoggedIn ? "Profile" : "Login"}</NavLink>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

export default Navbar;
