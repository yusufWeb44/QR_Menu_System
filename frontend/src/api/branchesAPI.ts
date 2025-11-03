import api from './axiosInstance';

export const BranchesAPI = {
  getBySlugAndId: (slug: string, branchId: number) =>
    api.get(`/branches/r/${slug}/${branchId}`),

  verify: (slug: string, branchId: number) =>
    api.get(`/branches/r/${slug}/${branchId}/verify`),

  getAllBySlug: (slug: string) =>
    api.get(`/branches/slug/${slug}`),

  getAllByRestaurantId: (restaurantId: number) =>
    api.get(`/branches/restaurant/${restaurantId}`),

  getByName: (name: string) => api.get(`/branches/name/${name}`),
  getById: (id: number) => api.get(`/branches/${id}`),

  create: (data: any) => api.post('/branches', data),
  updateName: (id: number, name: string) => api.patch(`/branches/${id}/name`, { newName: name }),
  updateAddress: (id: number, address: string) => api.patch(`/branches/${id}/address`, { newAddress: address }),
  updatePhone: (id: number, phone: string) => api.patch(`/branches/${id}/phone`, { newPhone: phone }),
  updateWorkDays: (id: number, work_days: string) => api.patch(`/branches/${id}/work-days`, { workDays: work_days }),

  delete: (id: number) => api.delete(`/branches/${id}`)
};