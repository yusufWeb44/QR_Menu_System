import React from "react";
import { useParams } from "react-router-dom";
import Header from "../../components/Common/Header/Header";
import HeroSection from "../../components/Customer/HeroSection/HeroSection";
import CategoryList from "../../components/Customer/categoriesItems/CategoryList";
import SpecialMealsList from "../../components/Customer/SpecialMeals/SpecialMealsList";
import "./HomePage.css";

export default function HomePage() {
  const { branchId, restaurantSlug } = useParams();

  // ⚙️ يمكنك لاحقاً جلب restaurantId الحقيقي من API بناء على slug
  const restaurantId = restaurantSlug === "jibo-burger" ? 2 : 1;

  return (
    <div className="homePage-container">
      <Header branch_id={Number(branchId)} restaurant_id={restaurantId} />

      <main className="main-content">
        <section className="slider-container">
          <h2 className="componant-table">القائمة</h2>
          <HeroSection restaurant_id={restaurantId} />
        </section>
        
        <section className="categories-slider">
          <h2 className="componant-table1">التصنيفات</h2>
          <CategoryList 
            branch_id={Number(branchId)}
            selectedCategoryId={null}
          />
        </section>

        <section className="featuredItems-container">
          <h2 className="componant-table2">الوجبات المميزة</h2>
          <SpecialMealsList branch_id={Number(branchId)} />
        </section>
      </main>
    </div>
  );
}