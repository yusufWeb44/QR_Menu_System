// src/contexts/RestaurantContext.tsx
import { createContext, useContext, type ReactNode } from 'react';
import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { BranchesAPI } from '../api/branchesAPI';

// نوع البيانات
interface BranchData {
  branch_id: number;
  restaurant_id: number;
  branch_name: string;
  branch_address: string;
  branch_phone: string;
  branch_work_days: string;
  restaurant_email: string;
}

interface RestaurantContextType {
  branchData: BranchData | null;
  branchId: number | null;
  restaurantId: number | null;
  restaurantSlug: string | null;
  isLoading: boolean;
  error: Error | null;
}

//  إنشاء Context
const RestaurantContext = createContext<RestaurantContextType | undefined>(undefined);

//  Hook لاستخدام Context
export function useRestaurant() {
  const context = useContext(RestaurantContext);
  if (context === undefined) {
    throw new Error('useRestaurant يجب استخدامه داخل RestaurantProvider');
  }
  return context;
}

//  Provider Component
export function RestaurantProvider({ children }: { children: ReactNode }) {
  const { restaurantSlug, branchId } = useParams<{ 
    restaurantSlug: string; 
    branchId: string 
  }>();

  // استخدام React Query لجلب البيانات
  const { data, isLoading, error } = useQuery<BranchData>({
    queryKey: ['branch', restaurantSlug, branchId],
    queryFn: async () => {
      if (!restaurantSlug || !branchId) {
        throw new Error('معلومات المطعم غير مكتملة');
      }

      const response = await BranchesAPI.getBySlugAndId(
        restaurantSlug,
        Number(branchId)
      );

      if (!response.data) {
        throw new Error('الفرع غير موجود');
      }

      return response.data;
    },
    enabled: !!restaurantSlug && !!branchId,
    staleTime: 10 * 60 * 1000, // 10 دقائق
    gcTime: 30 * 60 * 1000,    // 30 دقيقة
    retry: 2,
    refetchOnWindowFocus: false,
  });

  const value: RestaurantContextType = {
    branchData: data || null,
    branchId: branchId ? Number(branchId) : null,
    restaurantId: data?.restaurant_id || null,
    restaurantSlug: restaurantSlug || null,
    isLoading,
    error: error as Error | null,
  };

  return (
    <RestaurantContext.Provider value={value}>
      {children}
    </RestaurantContext.Provider>
  );
}