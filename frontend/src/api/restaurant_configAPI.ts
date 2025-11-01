import api from './axiosInstance';

export const RestaurantConfigAPI = {
  getByRestaurantId: (id: number) =>
    api.get(`/restaurant-config/restaurant/${id}`),

  getBySlug: (slug: string) =>
    api.get(`/restaurant-config/slug/${slug}`),

  create: (restaurantId: number, data: any) =>
    api.post(`/restaurant-config/${restaurantId}`, data),

  update: (restaurantId: number, data: any) =>
    api.put(`/restaurant-config/${restaurantId}`, data)
};
