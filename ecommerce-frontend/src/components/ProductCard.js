import React from "react";
import { Link } from "react-router-dom";
import { FiHeart, FiShoppingCart } from "react-icons/fi";
import { FaStar } from "react-icons/fa";

export const fallbackImages = [
  "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=900&q=80",
];

function ProductCard({ product, index = 0, onAddToCart }) {
  const image = product.image || fallbackImages[index % fallbackImages.length];
  const rating = product.rating || 4.5;
  const stock = Number(product.stock || 0);
  const inStock = stock > 0;

  return (
    <article className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lift dark:border-slate-800 dark:bg-slate-900">
      <Link to={`/product/${product._id}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden bg-slate-100 dark:bg-slate-800">
          <img className="h-full w-full object-cover transition duration-500 group-hover:scale-110" src={image} alt={product.name} />
          <span className="absolute left-4 top-4 rounded-full bg-gold px-3 py-1 text-xs font-black text-white">25% OFF</span>
          <span className={`absolute bottom-4 left-4 rounded-full px-3 py-1 text-xs font-black ${inStock ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"}`}>
            {inStock ? `${stock} in stock` : "Out of stock"}
          </span>
        </div>
      </Link>

      <div className="p-5">
        <div className="flex items-center justify-between gap-3">
          <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-black text-brand-700 dark:bg-brand-900/40 dark:text-brand-100">{product.category || "Electronics"}</span>
          <button className="grid h-9 w-9 place-items-center rounded-full bg-slate-100 text-slate-700 transition hover:bg-rose-50 hover:text-rose-600 dark:bg-slate-800 dark:text-slate-200" aria-label="Wishlist">
            <FiHeart />
          </button>
        </div>

        <div className="mt-3 flex items-center gap-1 text-sm text-gold">
          {[1, 2, 3, 4, 5].map((star) => <FaStar key={star} className={star <= Math.round(rating) ? "" : "opacity-25"} />)}
          <span className="ml-1 text-slate-500 dark:text-slate-400">{rating}</span>
        </div>

        <Link to={`/product/${product._id}`}>
          <h3 className="mt-2 line-clamp-2 min-h-12 text-lg font-black text-slate-950 transition hover:text-brand-700 dark:text-white">{product.name}</h3>
        </Link>
        <p className="mt-2 line-clamp-2 text-sm text-slate-500 dark:text-slate-400">{product.description || "Premium quality product with fast delivery and secure checkout."}</p>

        <div className="mt-4 flex items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-slate-400 line-through">Rs. {Math.round(Number(product.price || 0) * 1.25)}</p>
            <p className="text-2xl font-black text-slate-950 dark:text-white">Rs. {product.price}</p>
          </div>
          <button disabled={!inStock} onClick={() => onAddToCart(product)} className="grid h-12 w-12 place-items-center rounded-2xl bg-slate-950 text-white transition hover:bg-brand-600 disabled:cursor-not-allowed disabled:bg-slate-300 dark:bg-white dark:text-slate-950 dark:hover:bg-brand-100" aria-label="Add to cart">
            <FiShoppingCart />
          </button>
        </div>
        <Link to={`/product/${product._id}`} className="mt-4 block rounded-2xl border border-slate-200 py-2 text-center text-sm font-black text-slate-700 transition hover:border-brand-500 hover:text-brand-700 dark:border-slate-800 dark:text-slate-200">
          Quick view
        </Link>
      </div>
    </article>
  );
}

export default ProductCard;
