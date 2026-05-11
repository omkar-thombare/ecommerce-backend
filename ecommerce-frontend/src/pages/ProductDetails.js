import React, { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { FaStar } from "react-icons/fa";
import { FiHeart, FiShield, FiShoppingCart, FiTruck } from "react-icons/fi";
import ProductGrid from "../components/ProductGrid";
import { fallbackImages } from "../components/ProductCard";
import { useProducts } from "../context/ProductContext";
import api, { getApiError } from "../services/api";
import { getSingleProduct } from "../services/productService";

function ProductDetails() {
  const { id } = useParams();
  const { products, loading: productsLoading } = useProducts();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");
        const data = await getSingleProduct(id);
        setProduct(data);
      } catch (err) {
        setError(err.response?.data?.detail || err.message || "Unable to load product");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const relatedProducts = useMemo(() => {
    if (!product) {
      return [];
    }

    return products
      .filter((item) => item._id !== product._id && (item.category || "Electronics") === (product.category || "Electronics"))
      .slice(0, 4);
  }, [products, product]);

  const addToCart = async (item) => {
    const user_id = localStorage.getItem("user_id");

    if (!user_id) {
      toast.error("Please login before adding items to cart");
      return;
    }

    try {
      await api.post("/cart/add", {
        user_id,
        product_id: item._id,
        quantity: 1,
        product_name: item.name,
        price: item.price,
      });

      window.dispatchEvent(new Event("cart-changed"));
      toast.success(`${item.name} added to cart`);
    } catch (err) {
      toast.error(getApiError(err, "Error adding to cart"));
    }
  };

  if (loading) {
    return (
      <section className="page-shell py-10">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="skeleton h-[520px]" />
          <div className="space-y-4">
            <div className="skeleton h-12" />
            <div className="skeleton h-8 w-1/2" />
            <div className="skeleton h-32" />
          </div>
        </div>
      </section>
    );
  }

  if (error || !product) {
    return (
      <section className="page-shell py-16">
        <div className="glass-card p-10 text-center">
          <h1 className="text-3xl font-black">Product not found</h1>
          <p className="mt-2 text-slate-500">{error}</p>
          <Link to="/products" className="btn-primary mt-6">Back to products</Link>
        </div>
      </section>
    );
  }

  const image = product.image || fallbackImages[0];
  const inStock = Number(product.stock || 0) > 0;

  return (
    <section className="page-shell py-10">
      <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="overflow-hidden rounded-3xl bg-white p-4 shadow-soft dark:bg-slate-900">
          <img className="h-[520px] w-full rounded-3xl object-cover" src={image} alt={product.name} />
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-soft dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-black text-brand-700 dark:bg-brand-900/40 dark:text-brand-100">{product.category || "Electronics"}</span>
            <span className={`rounded-full px-3 py-1 text-xs font-black ${inStock ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"}`}>{inStock ? `${product.stock} in stock` : "Out of stock"}</span>
          </div>

          <h1 className="mt-5 text-4xl font-black leading-tight text-slate-950 dark:text-white">{product.name}</h1>
          <div className="mt-4 flex items-center gap-1 text-gold">
            {[1, 2, 3, 4, 5].map((star) => <FaStar key={star} />)}
            <span className="ml-2 text-sm font-semibold text-slate-500">4.8 | 128 reviews</span>
          </div>

          <p className="mt-6 text-4xl font-black">Rs. {product.price}</p>
          <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">{product.description || "Premium product with verified quality, fast delivery, and secure checkout."}</p>

          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            <button disabled={!inStock} onClick={() => addToCart(product)} className="btn-primary">
              <FiShoppingCart /> Add to Cart
            </button>
            <button className="btn-secondary">
              <FiHeart /> Wishlist
            </button>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-950"><FiTruck className="text-brand-600" /><p className="mt-2 font-bold">Fast delivery</p><p className="text-sm text-slate-500">Ships in 24 hours</p></div>
            <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-950"><FiShield className="text-brand-600" /><p className="mt-2 font-bold">Secure payment</p><p className="text-sm text-slate-500">Razorpay protected</p></div>
          </div>
        </div>
      </div>

      <div className="mt-10 rounded-3xl border border-slate-200 bg-white p-7 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-2xl font-black">Customer Reviews</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {["Excellent quality and quick delivery.", "Looks premium and works perfectly.", "Great value for the price."].map((review) => (
            <div key={review} className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-950">
              <div className="flex text-gold">{[1, 2, 3, 4, 5].map((star) => <FaStar key={star} />)}</div>
              <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">{review}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-12">
        <h2 className="mb-6 text-3xl font-black">Related Products</h2>
        <ProductGrid products={relatedProducts} loading={productsLoading} error="" onAddToCart={addToCart} />
      </div>
    </section>
  );
}

export default ProductDetails;
