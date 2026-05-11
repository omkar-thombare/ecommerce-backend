import React from "react";
import { Link } from "react-router-dom";
import { FiCpu, FiHeadphones, FiMonitor, FiShoppingBag, FiSmartphone, FiTruck } from "react-icons/fi";

const categories = [
  { name: "Electronics", icon: FiMonitor, color: "from-cyan-500 to-blue-600" },
  { name: "Fashion", icon: FiShoppingBag, color: "from-pink-500 to-rose-600" },
  { name: "Shoes", icon: FiTruck, color: "from-amber-500 to-orange-600" },
  { name: "Mobiles", icon: FiSmartphone, color: "from-emerald-500 to-teal-600" },
  { name: "Grocery", icon: FiCpu, color: "from-lime-500 to-green-600" },
  { name: "Accessories", icon: FiHeadphones, color: "from-violet-500 to-indigo-600" },
];

function Categories() {
  return (
    <section className="page-shell py-12">
      <div className="mb-7 flex items-end justify-between gap-4">
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-brand-600">Shop by category</p>
          <h2 className="mt-2 text-3xl font-black text-slate-950 dark:text-white">Explore popular departments</h2>
        </div>
        <Link to="/products" className="hidden text-sm font-bold text-brand-700 hover:underline sm:block">View all</Link>
      </div>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
        {categories.map((category) => {
          const Icon = category.icon;
          return (
            <Link key={category.name} to={`/products?category=${category.name}`} className="group rounded-3xl border border-slate-200 bg-white p-5 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-soft dark:border-slate-800 dark:bg-slate-900">
              <span className={`mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br ${category.color} text-2xl text-white transition group-hover:scale-110`}>
                <Icon />
              </span>
              <p className="mt-4 font-bold text-slate-900 dark:text-white">{category.name}</p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

export default Categories;
