import api from './axiosInstance';

export const MenuItemsAPI = {
  getByCategoryId: (categoryId: number) =>
    api.get(`/menu-items/category/${categoryId}`),

  getById: (itemId: number) =>
    api.get(`/menu-items/${itemId}`),

  create: (data: any) => api.post('/menu-items', data),
  update: (itemId: number, data: any) =>
    api.put(`/menu-items/${itemId}`, data),
  delete: (itemId: number) =>
    api.delete(`/menu-items/${itemId}`)
};
