import { privateAxios } from "./axios.service";

// Create deal
export const createDeal = async (deal) => {
  const response = await privateAxios.post("/admin/deals", deal);
  return response.data;
};

// Update deal
export const updateDeal = async (dealId, deal) => {
  const response = await privateAxios.patch(`/admin/deals/${dealId}`, deal);
  return response.data;
};

// Delete deal
export const deleteDeal = async (dealId) => {
  const response = await privateAxios.delete(`/admin/deals/${dealId}`);
  return response.data;
};