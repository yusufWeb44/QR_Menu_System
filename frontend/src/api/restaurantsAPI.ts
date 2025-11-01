import api from './axiosInstance';

export const RestaurantsAPI = {
  getAll: () => api.get('/restaurants'),
  getBySlug: (slug: string) => api.get(`/restaurants/slug/${slug}`),
  getBySlugWithConfig: (slug: string) => api.get(`/restaurants/slug/${slug}/config`),
  getById: (id: number) => api.get(`/restaurants/${id}`),
  getBasicInfo: (id: number) => api.get(`/restaurants/${id}/basic`),
  getByName: (name: string) => api.get(`/restaurants/name/${name}`),
  create: (data: any) => api.post('/restaurants', data),
  update: (id: number, data: any) => api.put(`/restaurants/${id}`, data),
  delete: (id: number) => api.delete(`/restaurants/${id}`)
};
