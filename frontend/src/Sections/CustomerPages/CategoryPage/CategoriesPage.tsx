// src/Sections/CustomerPages/CategoryPage/CategoriesPage.tsx
import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import "./CategoriesPage.css";

import SearchField from "../Components/SearchField/Search-field";
import CategoryList from "../Components/CategoryList/CategoryList";
import ItemCardList from "../Components/ItemList/ItemCardList";
import MealModal from "../Components/MealModal/MealModal";
import Header from "../Components/Common/Header/Header";
import Footer from "../Components/Common/Footer/Footer";
import LoadingState from "../Components/Common/LoadingState/LoadingState";
import ErrorState from "../Components/Common/ErrorState/ErrorState";

import { useRestaurantTheme } from "../../../theme";
import { useRestaurant } from "../../../contexts/RestaurantContext";
import { useCategoryById } from "../../../hooks/useCategories";

export default function CategoriesPage() {
  const [searchParams] = useSearchParams();
  const categoryIdFromURL = searchParams.get("category");

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMeal, setSelectedMeal] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // use Context
  const { branchId, restaurantSlug, isLoading: contextLoading, error: contextError } = useRestaurant();

  // theme
  useRestaurantTheme(restaurantSlug || '#1A8A8A');

  // categoryId
  const selectedCategoryId = useMemo(() => {
    return categoryIdFromURL ? parseInt(categoryIdFromURL) : null;
  }, [categoryIdFromURL]);

  // check category data
  const { data: categoryData } = useCategoryById(branchId, selectedCategoryId);

  // category name
  const categoryName = useMemo(() => {
    return categoryData?.category_name || "المنتجات";
  }, [categoryData]);

  // Handlers
  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleAddToCart = (itemId: number) => {
    console.log("🛒 تمت إضافة المنتج رقم:", itemId);
  };

  const handleCategorySelect = (id: number) => {
    // سيتم التنقل عبر CategoryList مباشرة
  };

  const openMealModal = (meal: any) => {
    setSelectedMeal(meal);
    setIsModalOpen(true);
  };

  // loading state
  if (contextLoading) {
    return (
      <div className="container">
        <Header />
        <LoadingState message="جارٍ تحميل بيانات المطعم..." />
      </div>
    );
  }

  // error handling
  if (contextError || !branchId) {
    return (
      <div className="container">
        <Header />
        <ErrorState 
          message={contextError?.message || 'هذا الفرع غير موجود أو الرابط غير صحيح'}
        />
      </div>
    );
  }

  // main render
  return (
    <div className="container">
      <Header />

      <section className="categories-slider1">
        <CategoryList
          branch_id={branchId}
          onCategorySelect={handleCategorySelect}
          selectedCategoryId={selectedCategoryId}
        />
      </section>

      <section className="search-container">
        <h1 className="categories-search-name">{categoryName}</h1>
        <SearchField onSearch={handleSearch} />
      </section>

      <section className="Items-container">
        <ItemCardList
          branch_id={branchId}
          category_id={selectedCategoryId ?? undefined}
          onAddToCart={handleAddToCart}
          searchQuery={searchQuery}
          openMealModal={openMealModal}
        />
      </section>

      <section className="Fotter-container">
        <Footer />
      </section>      

      <MealModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        meal={selectedMeal}
      />
    </div>
  );
}