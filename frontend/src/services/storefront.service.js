import { privateAxios, publicAxios } from "./axios.service";
import { getTokenFromLocalStorage } from "../auth/auth.helper";

// Coupons
export const getAllCoupons = async () => {
  const response = await publicAxios.get("/coupons");
  return response.data;
};

export const applyOrRemoveCoupon = async (apply, code, orderValue = 0) => {
  const response = await privateAxios.post("/coupons", null, {
    params: { apply: String(apply), code, orderValue },
  });
  return response.data;
};

export const createCoupon = async (coupon) => {
  const response = await privateAxios.post("/coupons/admin/create", coupon);
  return response.data;
};

export const deleteCoupon = async (couponId) => {
  const response = await privateAxios.delete(`/coupons/${couponId}`);
  return response.data;
};

// Wishlist
export const getWishlist = async () => {
  const response = await privateAxios.get("/api/wishlist");
  return response.data;
};

export const toggleWishlistProduct = async (productId) => {
  const response = await privateAxios.post(`/api/wishlist/add-product/${productId}`);
  return response.data;
};

export const removeWishlistProduct = async (productId) => {
  const response = await privateAxios.delete(`/api/wishlist/remove-product/${productId}`);
  return response.data;
};

// Reviews
export const getReviewsByProduct = async (productId) => {
  const response = await publicAxios.get(`/api/review/${productId}`);
  return response.data;
};

export const createReview = async (productId, payload) => {
  const response = await privateAxios.post(`/api/review/product/${productId}`, payload);
  return response.data;
};

export const updateReview = async (reviewId, payload) => {
  const response = await privateAxios.patch(`/api/review/${reviewId}`, payload);
  return response.data;
};

export const deleteReview = async (reviewId) => {
  const response = await privateAxios.delete(`/api/review/${reviewId}`);
  return response.data;
};

// Home Categories & Deals
export const getHomeData = async () => {
  const response = await publicAxios.get("/api/homeCategory/home");
  return response.data;
};

export const getAllHomeCategories = async () => {
  const response = await publicAxios.get("/api/homeCategory");
  return response.data;
};

export const createHomeCategoriesBatch = async (categories) => {
  const response = await privateAxios.post("/api/homeCategory", categories);
  return response.data;
};

export const createHomeCategory = async (category) => {
  const response = await privateAxios.post("/api/homeCategory/admin", category);
  return response.data;
};

export const updateHomeCategory = async (id, category) => {
  const response = await privateAxios.patch(`/api/homeCategory/admin/${id}`, category);
  return response.data;
};

export const deleteHomeCategory = async (id) => {
  const response = await privateAxios.delete(`/api/homeCategory/admin/${id}`);
  return response.data;
};

export const getAllDeals = async () => {
  const response = await publicAxios.get("/deals");
  return response.data;
};

export const getAllDealsAdmin = async () => {
  const response = await privateAxios.get("/admin/deals");
  return response.data;
};

export const createDeal = async (deal) => {
  const response = await privateAxios.post("/admin/deals", deal);
  return response.data;
};

export const updateDeal = async (id, deal) => {
  const response = await privateAxios.patch(`/admin/deals/${id}`, deal);
  return response.data;
};

export const deleteDeal = async (id) => {
  const response = await privateAxios.delete(`/admin/deals/${id}`);
  return response.data;
};

// AI ChatBot
export const askAiChatBot = async (prompt, productId = null) => {
  const token = getTokenFromLocalStorage();
  const client = token ? privateAxios : publicAxios;
  const response = await client.post(
    "/ai/chat",
    { prompt },
    { params: productId ? { productId } : undefined }
  );
  return response.data;
};
