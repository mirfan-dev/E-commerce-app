import { privateAxios, publicAxios } from "./axios.service";

// Create product
export const addProduct = async (product) => {
  const response = await privateAxios.post("/products", product);
  return response.data;
};

// Upload product image
export const addProductImage = async (file, productId) => {
  if (!file || !productId) return null;

  const data = new FormData();
  data.append("productImage", file);

  const response = await privateAxios.post(
    `/products/image/${productId}`,
    data
  );
  return response.data;
};

// Get all products with filters
export const getAllProduct = async (pageNumber = 0, filters = {}) => {
  const response = await publicAxios.get("/products", {
    params: { ...filters, pageNumber },
  });
  return response.data;
};

// Delete product
export const deleteProduct = async (productId) => {
  const response = await privateAxios.delete(`/products/${productId}`);
  return response.data;
};

// Update product
export const updateProduct = async (product, productId) => {
  const response = await privateAxios.put(
    `/products/${productId}`,
    product
  );
  return response.data;
};

// Search product
export const searchProduct = async (keyword) => {
  const response = await publicAxios.get(
    `/products/search/${encodeURIComponent(keyword)}`
  );
  return response.data;
};

// Get product by ID
export const getProductById = async (productId) => {
  const response = await publicAxios.get(`/products/${productId}`);
  return response.data;
};

// Product image URL
export const getProductImageUrl = (productId) =>
  `/products/image/${productId}`;