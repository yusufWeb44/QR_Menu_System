// src/Sections/CustomerPages/HomePage/HomePage.tsx

import "./HomePage.css";

import HeroSection from "../Components/BannersList/BannersList";
import CategoryList from "../Components/CategoryList/CategoryList";
import SpecialMealsList from "../Components/SpecialMeals/SpecialMealsList";
import ItemCard from "../Components/ItemList/ItemCard";

import Header from "../Components/Common/Header/Header";
import Footer from "../Components/Common/Footer/Footer";
import LoadingState from "../Components/Common/LoadingState/LoadingState";
import ErrorState from "../Components/Common/ErrorState/ErrorState";

import { useRestaurantTheme } from "../../../theme";
import { useRestaurant } from "../../../contexts/RestaurantContext";

import { useState, useEffect } from "react";
import { MenuCategoriesAPI } from "../../../api/menuCategoriesAPI";
import { MenuItemsAPI } from "../../../api/menuItemsAPI";

export default function HomePage() {
  const {
    branchId,
    restaurantId,
    restaurantSlug,
    isLoading,
    error
  } = useRestaurant();

  useRestaurantTheme(restaurantSlug || "#1A8A8A");

  // ============================
  //      CATEGORY PREVIEW
  // ============================

  const [categories, setCategories] = useState<any[]>([]);
  const [allItems, setAllItems] = useState<{ [id: number]: any[] }>({});
  const [visibleCount, setVisibleCount] = useState<{ [id: number]: number }>({});
  const [loadingCategories, setLoadingCategories] = useState(true);

  useEffect(() => {
    async function loadData() {
      if (!branchId) return;

      setLoadingCategories(true);

      try {
        const cats = await MenuCategoriesAPI.getByBranchId(branchId);
        setCategories(cats);

        const itemsMap: any = {};
        const countMap: any = {};

        for (const cat of cats) {
          const res = await MenuItemsAPI.getByCategoryId(cat.category_id);
          const active = res.data.filter((item: any) => item.is_active);

          itemsMap[cat.category_id] = active;
          countMap[cat.category_id] = 2; // first 2 items
        }

        setAllItems(itemsMap);
        setVisibleCount(countMap);
      } catch (err) {
        console.error("❌ خطأ:", err);
      } finally {
        setLoadingCategories(false);
      }
    }

    loadData();
  }, [branchId]);

  const showMore = (category_id: number) => {
    setVisibleCount((prev) => ({
      ...prev,
      [category_id]: prev[category_id] + 3
    }));
  };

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

  if (error || !branchId || !restaurantId) {
    return (
      <div className="homePage-container">
        <Header />
        <main className="main-content">
          <ErrorState
            title="عذراً، حدث خطأ"
            message={error?.message || "هذا الفرع غير موجود أو الرابط غير صحيح"}
            showRetryButton={true}
            onRetry={() => window.location.reload()}
          />
        </main>
      </div>
    );
  }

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
          <h2 className="componant-table2">الأكثر طلبا</h2>
          <SpecialMealsList branch_id={branchId} />
        </section>

        <section className="category-preview-wrapper">
          {loadingCategories ? (
            <p className="loading">جارٍ تحميل الأصناف...</p>
          ) : (
            categories.map((cat) => {
              const items = allItems[cat.category_id] || [];
              const visible = visibleCount[cat.category_id] || 3;
              const showButton = visible < items.length;

              return (
                <div key={cat.category_id} className="category-preview-block">
                  <div className="category-preview-header">
                    <h3 className="preview-title">{cat.category_name}</h3>
                  </div>

                  <div className="category-preview-items">
                    {items.slice(0, visible).map((item) => (
                      <ItemCard
                        key={item.item_id}
                        item_id={item.item_id}
                        item_name={item.item_name}
                        item_description={item.item_description}
                        item_price={item.item_price}
                        item_image={item.item_image}
                        openMealModal={(m) => console.log(m)}
                      />
                    ))}
                  </div>
                  {showButton && (
                    <button
                      className="preview-more-btn"
                      onClick={() => showMore(cat.category_id)}
                    >
                      عرض المزيد
                    </button>
                  )}
                </div>
              );
            })
          )}
        </section>
        </main>
        <section className="Fotter-container">
          <Footer />
        </section>

    </div>
  );
}