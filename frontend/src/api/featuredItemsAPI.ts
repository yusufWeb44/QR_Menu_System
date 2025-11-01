import api from './axiosInstance';

export const FeaturedItemsAPI = {
  getAll: async () => {
    const res = await api.get('/featured-items');
    return res.data;
  },

  getBySlugAndBranch: async (slug: string, branchId: number) => {
    const res = await api.get(`/featured-items/r/${slug}/${branchId}`);
    return res.data;
  },

  getByBranchId: async (branchId: number) => {
    const res = await api.get(`/featured-items/branch/${branchId}`);
    return res.data;
  },

  getById: async (id: number) => {
    const res = await api.get(`/featured-items/${id}`);
    return res.data;
  },

  create: (data: any) => api.post('/featured-items', data),

  deleteById: (id: number) => api.delete(`/featured-items/${id}`),

  deleteByBranchId: (branchId: number) =>
    api.delete(`/featured-items/branch/${branchId}`)
};
