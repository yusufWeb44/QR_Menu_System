import api from './axiosInstance';

export const BranchAdminsAPI = {
  getByBranchId: (branchId: number) =>
    api.get(`/branch-admins/branch/${branchId}`),

  getBySlugAndBranch: (slug: string, branchId: number) =>
    api.get(`/branch-admins/r/${slug}/${branchId}`),

  getById: (adminId: number) =>
    api.get(`/branch-admins/${adminId}`),

  getByEmail: (email: string) =>
    api.get(`/branch-admins/email/${email}`),

  checkPasswordExpired: (adminId: number) =>
    api.get(`/branch-admins/${adminId}/password-expired`),

  create: (data: any) => api.post('/branch-admins', data),
  update: (adminId: number, data: any) => api.put(`/branch-admins/${adminId}`, data),
  updateStatus: (adminId: number, status: string) => api.patch(`/branch-admins/${adminId}/status`, { status }),
  renewPassword: (adminId: number, newPassword: string) =>
    api.patch(`/branch-admins/${adminId}/renew-password`, { newPassword }),

  delete: (adminId: number) => api.delete(`/branch-admins/${adminId}`)
};