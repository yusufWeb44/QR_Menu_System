import api from './axiosInstance';

export const MenuImagesAPI = {
  getByItemId: (itemId: number) =>
    api.get(`/menu-images/item/${itemId}`),

  getById: (imageId: number) =>
    api.get(`/menu-images/${imageId}`),

  create: (data: any) => api.post('/menu-images', data),
  update: (imageId: number, data: any) =>
    api.put(`/menu-images/${imageId}`, data),
  delete: (imageId: number) =>
    api.delete(`/menu-images/${imageId}`)
};
