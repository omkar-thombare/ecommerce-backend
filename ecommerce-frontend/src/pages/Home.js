import React from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import Hero from "../components/Hero";
import Categories from "../components/Categories";
import ProductGrid from "../components/ProductGrid";
import { useProducts } from "../context/ProductContext";
import api, { getApiError } from "../services/api";

const deals = [
  { title: "Mobiles Mega Days", image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=900&q=80" },
  { title: "Sneaker Studio", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80" },
  { title: "Home Essentials", image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=900&q=80" },
];

const testimonials = [
  { name: "Aarav Mehta", text: "CARTIFY feels fast, premium, and checkout was smoother than most big stores." },
  { name: "Priya Sharma", text: "The order tracking and product cards make the shopping flow feel genuinely modern." },
  { name: "Neha Rao", text: "Beautiful UI, clear pricing, and Razorpay payment worked perfectly." },
];

function Home() {
  const { products, loading, error } = useProducts();
  const featuredProducts = products.slice(0, 4);

  const addToCart = async (product) => {
    const user_id = localStorage.getItem("user_id");

    if (!user_id) {
      toast.error("Please login before adding items to cart");
      return;
    }

    try {
      await api.post("/cart/add", {
        user_id,
        product_id: product._id,
        quantity: 1,
        product_name: product.name,
        price: product.price,
      });

      window.dispatchEvent(new Event("cart-changed"));
      toast.success(`${product.name} added to cart`);
    } catch (err) {
      toast.error(getApiError(err, "Error adding to cart"));
    }
  };

  return (
    <>
      <Hero />
      <Categories />
      <section className="page-shell py-8">
        <div className="mb-7 flex items-end justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-brand-600">Backend products</p>
            <h2 className="mt-2 text-3xl font-black text-slate-950 dark:text-white">Featured from MongoDB</h2>
          </div>
          <Link to="/products" className="text-sm font-bold text-brand-700 hover:underline">View all products</Link>
        </div>
        <ProductGrid products={featuredProducts} loading={loading} error={error} onAddToCart={addToCart} />
      </section>
      <section className="page-shell py-8">
        <div className="mb-7 flex items-end justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-brand-600">Curated offers</p>
            <h2 className="mt-2 text-3xl font-black text-slate-950 dark:text-white">Trending storefronts</h2>
          </div>
          <Link to="/products" className="text-sm font-bold text-brand-700 hover:underline">Shop all</Link>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {deals.map((deal, index) => (
            <motion.article key={deal.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }} className="group relative min-h-72 overflow-hidden rounded-3xl shadow-soft">
              <img src={deal.image} alt={deal.title} className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/10 to-transparent" />
              <div className="absolute bottom-0 p-6 text-white">
                <h3 className="text-2xl font-black">{deal.title}</h3>
                <p className="mt-2 text-sm text-slate-200">Handpicked products with fresh prices and fast checkout.</p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
      <section className="page-shell py-8">
        <div className="overflow-hidden rounded-[2rem] bg-cartify-gradient p-8 text-white shadow-lift lg:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_0.8fr]">
            <div>
              <p className="text-sm font-bold uppercase tracking-wide text-indigo-100">Flash sale</p>
              <h2 className="mt-3 text-4xl font-black">CARTIFY Weekend Drop</h2>
              <p className="mt-3 max-w-2xl text-indigo-100">Limited-time deals across mobiles, shoes, accessories and electronics. Add products from the live backend catalog and checkout securely.</p>
              <Link to="/products" className="btn-primary mt-6 bg-white text-slate-950 hover:bg-indigo-50">Explore sale</Link>
            </div>
            <div className="grid grid-cols-3 gap-3 text-center">
              {["24", "12", "48"].map((time, index) => (
                <div key={time} className="rounded-3xl bg-white/10 p-5 backdrop-blur">
                  <p className="text-3xl font-black">{time}</p>
                  <p className="mt-1 text-xs font-bold uppercase text-indigo-100">{["Hours", "Mins", "Secs"][index]}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="page-shell py-8">
        <div className="mb-7">
          <p className="text-sm font-bold uppercase tracking-wide text-brand-600">Loved by shoppers</p>
          <h2 className="mt-2 text-3xl font-black text-slate-950 dark:text-white">Premium shopping feedback</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {testimonials.map((item) => (
            <article key={item.name} className="glass-card p-6">
              <p className="text-lg font-semibold leading-8 text-slate-700 dark:text-slate-200">"{item.text}"</p>
              <p className="mt-5 font-black text-slate-950 dark:text-white">{item.name}</p>
              <p className="text-sm text-slate-500">Verified CARTIFY customer</p>
            </article>
          ))}
        </div>
      </section>
      <section className="page-shell py-8">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 text-center shadow-soft dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm font-bold uppercase tracking-wide text-brand-600">Newsletter</p>
          <h2 className="mt-2 text-3xl font-black">Get CARTIFY deals first</h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-500 dark:text-slate-400">Weekly offers, new arrivals and delivery updates in one clean email.</p>
          <div className="mx-auto mt-6 flex max-w-xl rounded-full bg-slate-100 p-1 dark:bg-slate-950">
            <input className="min-w-0 flex-1 rounded-full bg-transparent px-5 text-sm outline-none dark:text-white" placeholder="Enter email address" />
            <button className="btn-primary px-6">Subscribe</button>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
