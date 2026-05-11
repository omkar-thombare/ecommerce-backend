import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";
import { FiFilter } from "react-icons/fi";
import ProductGrid from "../components/ProductGrid";
import SearchBar from "../components/SearchBar";
import { useProducts } from "../context/ProductContext";
import api, { getApiError } from "../services/api";

const pageSize = 8;
const categories = ["All", "Electronics", "Mobiles", "Fashion", "Shoes", "Grocery", "Accessories"];

function Product() {
  const { products, loading, error } = useProducts();
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("search") || "");
  const [category, setCategory] = useState(searchParams.get("category") || "All");
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);

  useEffect(() => {
    setQuery(searchParams.get("search") || "");
    setCategory(searchParams.get("category") || "All");
    setPage(1);
  }, [searchParams]);

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const nextProducts = products.filter((product) => {
      const matchesSearch = product.name?.toLowerCase().includes(normalizedQuery);
      const matchesCategory = category === "All" || (product.category || "Electronics") === category;
      return matchesSearch && matchesCategory;
    });

    if (sort === "low-high") {
      nextProducts.sort((a, b) => Number(a.price) - Number(b.price));
    }

    if (sort === "high-low") {
      nextProducts.sort((a, b) => Number(b.price) - Number(a.price));
    }

    if (sort === "newest") {
      nextProducts.reverse();
    }

    return nextProducts;
  }, [products, query, category, sort]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / pageSize));
  const paginatedProducts = filteredProducts.slice((page - 1) * pageSize, page * pageSize);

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
    <section className="page-shell py-10">
      <div className="mb-8 rounded-3xl bg-card-shine p-6 shadow-soft dark:bg-none dark:bg-slate-900">
        <p className="text-sm font-bold uppercase tracking-wide text-brand-600">Live marketplace</p>
        <div className="mt-3 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1 className="text-4xl font-black text-slate-950 dark:text-white">All products from FastAPI</h1>
            <p className="mt-2 text-slate-500 dark:text-slate-400">Dynamic MongoDB products with live search, category filters, sorting and cart actions.</p>
          </div>
          <div className="flex w-full flex-col gap-3 lg:w-auto sm:flex-row">
            <SearchBar value={query} onChange={(value) => { setQuery(value); setPage(1); }} />
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="input-field sm:w-48">
              <option value="newest">Newest First</option>
              <option value="low-high">Price: Low to High</option>
              <option value="high-low">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
        <aside className="h-fit rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h2 className="flex items-center gap-2 text-lg font-black"><FiFilter /> Categories</h2>
          <div className="mt-5 grid gap-2">
            {categories.map((item) => (
              <button key={item} onClick={() => { setCategory(item); setPage(1); }} className={`rounded-2xl px-4 py-3 text-left text-sm font-bold transition ${category === item ? "bg-brand-600 text-white" : "bg-slate-50 text-slate-700 hover:bg-brand-50 hover:text-brand-700 dark:bg-slate-950 dark:text-slate-300"}`}>
                {item}
              </button>
            ))}
          </div>
          <div className="mt-6 rounded-2xl bg-gradient-to-br from-slate-950 to-brand-900 p-5 text-white">
            <p className="text-sm font-bold">FastAPI connected</p>
            <p className="mt-2 text-xs text-cyan-100">{products.length} products loaded from backend.</p>
          </div>
        </aside>

        <div>
          <ProductGrid products={paginatedProducts} loading={loading} error={error} onAddToCart={addToCart} />
          {!loading && !error && filteredProducts.length > 0 && (
            <div className="mt-8 flex justify-center gap-2">
              {Array.from({ length: totalPages }).map((_, index) => (
                <button key={index} onClick={() => setPage(index + 1)} className={`h-10 w-10 rounded-full text-sm font-bold ${page === index + 1 ? "bg-brand-600 text-white" : "bg-white text-slate-700 shadow-sm dark:bg-slate-900 dark:text-slate-200"}`}>
                  {index + 1}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default Product;
