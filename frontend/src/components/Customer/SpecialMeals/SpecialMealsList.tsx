import SpecialMeals from './SpecialMeals';
import { useState, useEffect } from 'react';

// استيراد بيانات JSON الوهمية
import data from '../../../mockDatabase.json';

interface MenuItem {
  item_id: number;
  category_id: number;
  item_name: string;
  item_description: string;
  item_price: number;
  item_image_url: string;
  is_active: boolean;
}

interface FeaturedItem {
  featured_id: number;
  branch_id: number;
  item_id: number;
}

interface SpecialMealsListProps {
  branch_id: number; // فرع محدد
}

export default function SpecialMealsList({ branch_id }: SpecialMealsListProps) {
  const [specialMeals, setSpecialMeals] = useState<MenuItem[]>([]);

  useEffect(() => {
    const menuItems: MenuItem[] = data.menu_items;
    const featuredItems: FeaturedItem[] = data.featured_items;

    // تصفية العناصر المميزة حسب الفرع
    const featuredForBranch = featuredItems.filter(f => f.branch_id === branch_id);

    const featuredMeals = featuredForBranch
      .map(f => menuItems.find(item => item.item_id === f.item_id))
      .filter(Boolean) as MenuItem[];

    setSpecialMeals(featuredMeals);
  }, [branch_id]);

  return (
    <section className="special-meals-list">
      <div className="special-meals-container">
        {specialMeals.map(meal => (
          <SpecialMeals
            key={meal.item_id}
            id={meal.item_id}
            name={meal.item_name}
            pic={meal.item_image_url}
            about={meal.item_description}
            cnt={1}
            price={meal.item_price}
            discount={0} // يمكنك تعديلها إذا أردت جلب الخصم من JSON لاحقاً
          />
        ))}
      </div>
    </section>
  );
}