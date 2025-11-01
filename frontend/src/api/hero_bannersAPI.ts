import api from './axiosInstance';

export const HeroBannersAPI = {
  // 🔹 جلب جميع البانرات حسب "slug" المطعم
  getByRestaurantSlug: async (slug: string) => {
    const res = await api.get(`/hero-banners/slug/${slug}`);
    return res.data;
  },

  // 🔹 جلب جميع البانرات حسب "restaurant_id"
  getAllByRestaurantId: async (restaurantId: number) => {
    const res = await api.get(`/hero-banners/restaurant/${restaurantId}`);
    return res.data;
  },

  // 🔹 جلب بانر واحد حسب ID
  getById: async (bannerId: number) => {
    const res = await api.get(`/hero-banners/${bannerId}`);
    return res.data;
  },

  // 🔹 إنشاء بانر جديد
  create: (data: any) => api.post('/hero-banners', data),

  // 🔹 تعديل بانر موجود
  update: (restaurantId: number, bannerId: number, data: any) =>
    api.put(`/hero-banners/${restaurantId}/${bannerId}`, data),

  // 🔹 حذف بانر
  delete: (restaurantId: number, bannerId: number) =>
    api.delete(`/hero-banners/${restaurantId}/${bannerId}`)
};
