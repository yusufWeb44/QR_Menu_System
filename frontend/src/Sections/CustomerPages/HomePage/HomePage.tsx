import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

import "./HomePage.css";

import HeroSection from "../Components/BannersList/BannersList";
import CategoryList from "../Components/CategoryList/CategoryList";
import SpecialMealsList from "../Components/SpecialMeals/SpecialMealsList";
import { BranchesAPI } from "../../../api/branchesAPI";
import Header from "../Components/Common/Header/Header";
import { useRestaurantTheme } from "../../../theme";

export default function HomePage() {
  const { restaurantSlug, branchId } = useParams();
  const [restaurantId, setRestaurantId] = useState<number | null>(null);
  const [validBranch, setValidBranch] = useState<boolean | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const branchData = await BranchesAPI.getBySlugAndId(
          String(restaurantSlug),
          Number(branchId)
        );

        const data = branchData.data;
        setRestaurantId(data.restaurant_id)
      } catch (err) {
        console.error(err);
        setValidBranch(false);
      } 
    }

    if (restaurantSlug && branchId) fetchData();
  }, [restaurantSlug, branchId]);

  useRestaurantTheme(restaurantSlug || '#1A8A8A');

  if (validBranch === false)
    return <p>⚠️ هذا الفرع - المطعم غير تابع لهذا الرابط أو غير موجود.</p>;

  return (
    <div className="homePage-container">
      <Header />

      <main className="main-content">
        <section className="slider-container">
          <h2 className="componant-table">القائمة</h2>
          <HeroSection restaurant_id={Number(restaurantId)} />
        </section>

        <section className="categories-slider">
          <h2 className="componant-table1">التصنيفات</h2>
          <CategoryList branch_id={Number(branchId)} selectedCategoryId={null} />
        </section>

        <section className="featuredItems-container">
          <h2 className="componant-table2">الوجبات المميزة</h2>
          <SpecialMealsList branch_id={Number(branchId)} />
        </section>
      </main>
    </div>
  );
}