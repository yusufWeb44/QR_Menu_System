import { useQuery } from '@tanstack/react-query';
import { MenuCategoriesAPI } from '../api/menuCategoriesAPI';

export function useCategories(branchId: number | null) {
  return useQuery({
    queryKey: ['categories', branchId],
    queryFn: async () => {
      if (!branchId) throw new Error('Branch ID مطلوب');
      return await MenuCategoriesAPI.getByBranchId(branchId);
    },
    enabled: !!branchId,
    staleTime: 10 * 60 * 1000, // 10 دقائق
    gcTime: 30 * 60 * 1000,
    retry: 2,
    refetchOnWindowFocus: false,
  });
}

export function useCategoryById(branchId: number | null, categoryId: number | null) {
  return useQuery({
    queryKey: ['category', branchId, categoryId],
    queryFn: async () => {
      if (!branchId || !categoryId) throw new Error('معلومات غير كاملة');
      return await MenuCategoriesAPI.getById(branchId, categoryId);
    },
    enabled: !!branchId && !!categoryId,
    staleTime: 10 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
    retry: 2,
    refetchOnWindowFocus: false,
  });
}