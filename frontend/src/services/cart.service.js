import { privateAxios } from "./axios.service";

// Get user cart
export const getUserCart = async () => {
  const response = await privateAxios.get("/api/cart");
  return response.data;
};

// Add item to cart
export const addItemToCart = async (productId, sizes, quantity) => {
  const response = await privateAxios.put("/api/cart/add", {
    productId,
    sizes,
    quantity,
  });
  return response.data;
};

// Remove item from cart
export const removeCartItem = async (cartItemId) => {
  const response = await privateAxios.delete(`/api/cart/${cartItemId}`);
  return response.data;
};

// Update cart item
export const updateCartItem = async (cartItemId, cartItem) => {
  const response = await privateAxios.put(
    `/api/cart/item/${cartItemId}`,
    cartItem
  );
  return response.data;
};