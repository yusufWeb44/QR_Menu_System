import { useState, useEffect } from "react";
import CategoryItem from "./CategoryItem";
import mockData from "../../../mockDatabase.json";

interface CategoryListProps {
  branch_id: number;
  onCategorySelect?: (categoryId: number) => void;
  selectedCategoryId?: number | null;
}

interface Category {
  category_id: number;
  branch_id: number;
  category_name: string;
  category_image: string;
  is_active?: boolean;
}

export default function CategoryList({ 
  branch_id, 
  onCategorySelect,
  selectedCategoryId = null
}: CategoryListProps) {
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    const branchCategories = (mockData.menu_categories || []).filter(
      (cat: any) => cat.branch_id === branch_id && (cat.is_active === undefined || cat.is_active)
    );
    setCategories(branchCategories);
  }, [branch_id]);

  const handleCategoryClick = (categoryId: number) => {
    if (onCategorySelect) {
      onCategorySelect(categoryId);
    }
  };

  if (categories.length === 0) {
    return <p className="no-categories">لا توجد فئات متاحة</p>;
  }

  return (
    <div className="categoryList-container scroll-wrapper">
      {categories.map((category) => (
        <CategoryItem
          key={category.category_id}
          category_id={category.category_id}
          category_name={category.category_name}
          category_image={category.category_image}
          onClick={handleCategoryClick}
          isSelected={selectedCategoryId === category.category_id}
        />
      ))}
    </div>
  );
}