import { useState, useEffect } from "react";
import CategoryItem from "./CategoryItem";
import mockData from "../../../mockDatabase.json";
import "./categoryItem.css"

interface CategoryListProps {
  branch_id: number;
  onCategorySelect?: (categoryId: number) => void;
  selectedCategoryId?: number | null; 
}

export default function CategoryList({ 
  branch_id, 
  onCategorySelect,
  selectedCategoryId // ← استقبل الفئة المختارة من الـ parent
}: CategoryListProps) {
  const [categories, setCategories] = useState<{category_id: number; category_name: string; category_image: string;}[]>([]);
  const [activeCategory, setActiveCategory] = useState<number | null>(null);

  useEffect(() => {
    const filtered = (mockData.menu_categories || []).filter(
      (c) => c.branch_id === branch_id
    );
    setCategories(filtered);
    
    // ← إذا في فئة مختارة من الخارج، استخدمها
    if (selectedCategoryId) {
      setActiveCategory(selectedCategoryId);
    } else if (filtered.length > 0) {
      setActiveCategory(filtered[0].category_id);
    }
  }, [branch_id, selectedCategoryId]); 

  const handleClick = (categoryId: number) => {
    setActiveCategory(categoryId);
    onCategorySelect?.(categoryId);
  };

  return (
    <div className="category-list scroll-wrapper">
      {categories.map((c) => (
        <CategoryItem
          key={c.category_id}
          category_id={c.category_id}
          category_name={c.category_name}
          category_image={c.category_image}
          isActive={c.category_id === activeCategory}
          onClick={handleClick}
        />
      ))}
    </div>
  );
}