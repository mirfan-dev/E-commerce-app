import { publicAxios } from "./axios.service";

export async function getHomeCategories(config = {}) {
  return (await publicAxios.get('/api/homeCategory', config)).data
}