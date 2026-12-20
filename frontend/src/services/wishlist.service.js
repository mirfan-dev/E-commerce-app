import { privateAxios } from './axios.service'

// The backend toggles membership on this POST endpoint.
export async function getWishlist() {
  return (await privateAxios.get('/api/wishlist')).data
}

export async function toggleWishlistProduct(productId) {
  return (await privateAxios.post('/api/wishlist/add-product/' + encodeURIComponent(productId))).data
}
