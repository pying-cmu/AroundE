import { request } from '../utils/request';

export async function getProducts() {
  try {
    const data = await request('/api/products');
    console.log(data)
    return data;
  } catch (error) {
    console.error('Error fetching products:', error);
    throw error;
  }
}

export async function deleteProduct(id) {
  try {
    const data = await request(`/api/products/${id}`, {
      method: 'DELETE',
    });
    return data;
  } catch (error) {
    console.error(`Error deleting product with id ${id}:`, error);
    throw error;
  }
}
