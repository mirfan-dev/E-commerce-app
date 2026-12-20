import { privateAxios } from "./axios.service";

// Create order
export const createOrder = async (shippingAddress) => {
  const response = await privateAxios.post("/orders", shippingAddress);
  return response.data;
};

// Get user order history
export const getUserOrders = async () => {
  const response = await privateAxios.get("/orders/user");
  return response.data;
};

// Get order by ID
export const getOrderById = async (orderId) => {
  const response = await privateAxios.get(`/orders/${orderId}`);
  return response.data;
};

// Get order item by ID
export const getOrderItemById = async (orderItemId) => {
  const response = await privateAxios.get(`/orders/item/${orderItemId}`);
  return response.data;
};

// Cancel order
export const cancelOrder = async (orderId) => {
  const response = await privateAxios.put(`/orders/${orderId}/cancel`);
  return response.data;
};