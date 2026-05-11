import api from "./api";

export const getAllProducts = async () => {
  const res = await api.get("/product/");
  return res.data;
};

export const getSingleProduct = async (id) => {
  const res = await api.get(`/product/${id}`);
  return res.data;
};
