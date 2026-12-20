import { privateAxios, publicAxios } from "./axios.service";

// Apply coupon
export const applyCoupon = async (code, orderValue) => {
  const response = await privateAxios.post("/coupons", null, {
    params: {
      apply: true,
      code,
      orderValue,
    },
  });
  return response.data;
};

// Remove coupon
export const removeCoupon = async (code, orderValue = 0) => {
  const response = await privateAxios.post("/coupons", null, {
    params: {
      apply: false,
      code,
      orderValue,
    },
  });
  return response.data;
};

// Create coupon
export const createCoupon = async (coupon) => {
  const response = await privateAxios.post("/coupons/admin/create", coupon);
  return response.data;
};

// Delete coupon
export const deleteCoupon = async (couponId) => {
  const response = await privateAxios.delete(`/coupons/${couponId}`);
  return response.data;
};

// Get all coupons
export const getAllCoupons = async () => {
  const response = await publicAxios.get("/coupons");
  return response.data;
};