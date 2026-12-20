import { privateAxios, publicAxios } from "./axios.service";

// Send chatbot message
export const chatWithAI = async (prompt, productId = null, isLoggedIn = false) => {
  const axios = isLoggedIn ? privateAxios : publicAxios;

  const response = await axios.post(
    "/ai/chat",
    { prompt },
    {
      params: productId ? { productId } : {},
    }
  );

  return response.data;
};