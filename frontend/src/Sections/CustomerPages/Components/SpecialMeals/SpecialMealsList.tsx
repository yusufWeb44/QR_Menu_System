import { useState, useEffect } from "react";
import SpecialMeals from "./SpecialMeals";
import { FeaturedItemsAPI } from "../../../../api/featuredItemsAPI";
import "./SpecialMeals.css";

interface MenuItem {
  item_id: number;
  category_id: number;
  item_name: string;
  item_description: string;
  item_price: number;
  item_image: string;
  is_active: boolean;
}

interface SpecialMealsListProps {
  branch_id: number;
}

export default function SpecialMealsList({ branch_id }: SpecialMealsListProps) {
  const [specialMeals, setSpecialMeals] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);

  // 👇 عدد العناصر المعروضة الآن
  const [visibleCount, setVisibleCount] = useState(2);

  useEffect(() => {
    async function fetchFeaturedMeals() {
      try {
        setLoading(true);
        const data = await FeaturedItemsAPI.getByBranchId(branch_id);
        setSpecialMeals(data);
      } catch (error) {
        console.error("خطأ في تحميل الوجبات المميزة:", error);
        setSpecialMeals([]);
      } finally {
        setLoading(false);
      }
    }

    if (branch_id) {
      fetchFeaturedMeals();
    }
  }, [branch_id]);

  if (loading) return <p className="loading">جاري التحميل...</p>;
  if (specialMeals.length === 0) return <p className="no-items">لا توجد وجبات مميزة حالياً</p>;

  // 👇 عرض فقط العناصر المطلوبة
  const displayedMeals = specialMeals.slice(0, visibleCount);

  return (
    <section className="special-meals-list">
      <div className="special-meals-container">
        {displayedMeals.map((meal) => (
          <SpecialMeals
            key={meal.item_id}
            id={meal.item_id}
            name={meal.item_name}
            pic={meal.item_image}
            about={meal.item_description}
            cnt={1}
            price={meal.item_price}
            discount={0}
          />
        ))}
      </div>

      {/* زر عرض المزيد */}
      {visibleCount < specialMeals.length && (
        <button
          className="load-more-btn"
          onClick={() => setVisibleCount((prev) => prev + 2)}
        >
          عرض المزيد
        </button>
      )}
    </section>
  );
}