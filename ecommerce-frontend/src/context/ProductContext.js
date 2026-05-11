import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { getAllProducts } from "../services/productService";

const ProductContext = createContext(null);

export function ProductProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await getAllProducts();
      setProducts(data);
    } catch (err) {
      setError(err.response?.data?.detail || err.message || "Unable to load products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const value = useMemo(() => ({
    products,
    loading,
    error,
    refetchProducts: fetchProducts,
  }), [products, loading, error]);

  return <ProductContext.Provider value={value}>{children}</ProductContext.Provider>;
}

export function useProducts() {
  return useContext(ProductContext);
}
