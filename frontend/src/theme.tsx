import { useEffect } from 'react';
import { RestaurantConfigAPI } from './api/restaurant_configAPI'; // عدّل المسار حسب مكان الملف

export function useRestaurantTheme(slug: string) {
  useEffect(() => {
    if (!slug) return;

    async function fetchTheme() {
      try {
        const { data } = await RestaurantConfigAPI.getBySlug(slug);
        const primaryColor = data?.background_color || '#1A8A8A';
        applyDynamicColors(primaryColor);
      } catch (error) {
        console.error('Error loading restaurant config:', error);
      }
    }

    fetchTheme();
  }, [slug]);
}

function applyDynamicColors(primary: string) {
  document.documentElement.style.setProperty('--primary-color', primary);
}