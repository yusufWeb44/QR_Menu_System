// src/Sections/CustomerPages/HomePage/HomePage.tsx
import React from "react";
import "./HomePage.css";

import HeroSection from "../Components/BannersList/BannersList";
import CategoryList from "../Components/CategoryList/CategoryList";
import SpecialMealsList from "../Components/SpecialMeals/SpecialMealsList";
import Header from "../Components/Common/Header/Header";
import Footer from "../Components/Common/Footer/Footer";
import LoadingState from "../Components/Common/LoadingState/LoadingState";
import ErrorState from "../Components/Common/ErrorState/ErrorState";

import { useRestaurantTheme } from "../../../theme";
import { useRestaurant } from "../../../contexts/RestaurantContext";

export default function HomePage() {
  const { 
    branchId, 
    restaurantId, 
    restaurantSlug, 
    isLoading, 
    error 
  } = useRestaurant();

  useRestaurantTheme(restaurantSlug || '#1A8A8A');

  // 🔹 حالة التحميل
  if (isLoading) {
    return (
      <div className="homePage-container">
        <Header />
        <main className="main-content">
          <LoadingState message="جارٍ تحميل بيانات المطعم..." />
        </main>
      </div>
    );
  }

  // 🔹 حالة الخطأ
  if (error || !branchId || !restaurantId) {
    return (
      <div className="homePage-container">
        <Header />
        <main className="main-content">
          <ErrorState 
            title="عذراً، حدث خطأ"
            message={error?.message || 'هذا الفرع غير موجود أو الرابط غير صحيح'}
            showRetryButton={true}
            onRetry={() => window.location.reload()}
          />
        </main>
      </div>
    );
  }

  // 🔹 العرض الطبيعي
  return (
    <div className="homePage-container">
      <Header />

      <main className="main-content">
        <section className="slider-container">
          <HeroSection restaurant_id={restaurantId} />
        </section>

        <section className="categories-slider">
          <h2 className="componant-table1">التصنيفات</h2>
          <CategoryList branch_id={branchId} selectedCategoryId={null} />
        </section>

        <section className="featuredItems-container">
          <h2 className="componant-table2">الوجبات المميزة</h2>
          <SpecialMealsList branch_id={branchId} />
        </section>

        <section className="Fotter-container">
          <Footer />
        </section>
      </main>
    </div>
  );
}