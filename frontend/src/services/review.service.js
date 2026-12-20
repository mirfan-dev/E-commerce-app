import { privateAxios, publicAxios } from "./axios.service";

// Get reviews by product ID
export const getReviewsByProductId = async (productId) => {
  const response = await publicAxios.get(`/review/${productId}`);
  return response.data;
};

// Create review
export const createReview = async (productId, review) => {
  const response = await privateAxios.post(
    `/review/product/${productId}`,
    review
  );
  return response.data;
};

// Update review
export const updateReview = async (reviewId, review) => {
  const response = await privateAxios.patch(
    `/review/${reviewId}`,
    review
  );
  return response.data;
};

// Delete review
export const deleteReview = async (reviewId) => {
  const response = await privateAxios.delete(`/review/${reviewId}`);
  return response.data;
};