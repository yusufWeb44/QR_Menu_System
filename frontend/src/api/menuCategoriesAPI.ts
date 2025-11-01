import api from './axiosInstance';

export const MenuCategoriesAPI = {
  getByBranchId: async (branchId: number) => {
    const res = await api.get(`/menu-categories/branch/${branchId}`);
    return res.data;
  },

  getBySlugAndBranch: async (slug: string, branchId: number) => {
    const res = await api.get(`/menu-categories/r/${slug}/${branchId}`);
    return res.data;
  },

  getById: async (branchId: number, categoryId: number) => {
    const res = await api.get(`/menu-categories/${branchId}/${categoryId}`);
    return res.data;
  },

  create: (data: any) => api.post('/menu-categories', data),
  update: (branchId: number, categoryId: number, data: any) =>
    api.put(`/menu-categories/${branchId}/${categoryId}`, data),
  delete: (branchId: number, categoryId: number) =>
    api.delete(`/menu-categories/${branchId}/${categoryId}`)
};
