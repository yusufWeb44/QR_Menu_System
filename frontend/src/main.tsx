// frontend/src/main.tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

// إنشاء QueryClient
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2,                      // إعادة المحاولة مرتين عند الفشل
      refetchOnWindowFocus: false,   // عدم إعادة التحميل عند العودة للتطبيق
      staleTime: 8 * 60 * 1000,     // البيانات صالحة لمدة 8 دقائق
      gcTime: 10 * 60 * 1000,       // حذف البيانات بعد 10 دقائق من عدم الاستخدام
    },
  },
});

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </React.StrictMode>
);