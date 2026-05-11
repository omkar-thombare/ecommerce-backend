import React from "react";
import { Link } from "react-router-dom";
import { FiPackage } from "react-icons/fi";
import ProductCard from "./ProductCard";

function ProductGrid({ products, loading, error, onAddToCart }) {
  if (loading) {
    return (
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => <div key={index} className="skeleton h-96" />)}
      </div>
    );
  }

  if (error) {
    return (
      <div className="glass-card p-10 text-center">
        <FiPackage className="mx-auto text-5xl text-rose-500" />
        <h2 className="mt-4 text-2xl font-black">Products could not load</h2>
        <p className="mt-2 text-slate-500">{error}</p>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="glass-card p-10 text-center">
        <FiPackage className="mx-auto text-5xl text-brand-600" />
        <h2 className="mt-4 text-2xl font-black">No products found</h2>
        <p className="mt-2 text-slate-500">Try clearing search or choosing another category.</p>
        <Link to="/products" className="btn-primary mt-6">Reset filters</Link>
      </div>
    );
  }

  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {products.map((product, index) => (
        <ProductCard key={product._id || product.name} product={product} index={index} onAddToCart={onAddToCart} />
      ))}
    </div>
  );
}

export default ProductGrid;
