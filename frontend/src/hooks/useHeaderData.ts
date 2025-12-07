// src/hooks/useHeaderData.ts
import { useQuery } from '@tanstack/react-query';
import { BranchesAPI } from '../api/branchesAPI';
import { RestaurantConfigAPI } from '../api/restaurant_configAPI';
import { RestaurantsAPI } from '../api/restaurantsAPI';

interface HeaderData {
  branchInfo: any;
  restaurantLogo: string | null;
  restaurantSlug: string | null;
}

export function useHeaderData(branchId: string | undefined) {
  return useQuery<HeaderData>({
    queryKey: ['headerData', branchId],
    queryFn: async () => {
      if (!branchId) throw new Error('Branch ID مطلوب');

      // جلب البيانات الأساسية
      const branchRes = await BranchesAPI.getById(Number(branchId));
      const branch = branchRes.data;

      if (!branch || !branch.restaurant_id) {
        throw new Error('بيانات الفرع غير مكتملة');
      }

      // جلب البيانات الإضافية بشكل متوازي
      const [configRes, basicRes] = await Promise.all([
        RestaurantConfigAPI.getByRestaurantId(branch.restaurant_id).catch(() => null),
        RestaurantsAPI.getBasicInfo(branch.restaurant_id).catch(() => null)
      ]);

      const configData = Array.isArray(configRes?.data) 
        ? configRes.data[0] 
        : configRes?.data;

      return {
        branchInfo: branch,
        restaurantLogo: configData?.restaurant_logo || null,
        restaurantSlug: basicRes?.data?.restaurant_slug || null
      };
    },
    enabled: !!branchId,
    staleTime: 10 * 60 * 1000, // Cache لمدة 10 دقائق
    gcTime: 30 * 60 * 1000,
    retry: 2,
    refetchOnWindowFocus: false
  });
}