import { useState, useEffect } from "react";
import CategoryItem from "./CategoryItem";
import { MenuCategoriesAPI } from "../../../../api/menuCategoriesAPI"; // 👈 استدعاء الـ API
import "./categoryItem.css";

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
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCategories() {
      try {
        setLoading(true);
        const data = await MenuCategoriesAPI.getByBranchId(branch_id); // 👈 استدعاء API فعلي
        setCategories(data);
      } catch (error) {
        console.error("خطأ في تحميل الفئات:", error);
        setCategories([]);
      } finally {
        setLoading(false);
      }
    }

    if (branch_id) {
      fetchCategories();
    }
  }, [branch_id]);

  const handleCategoryClick = (categoryId: number) => {
    if (onCategorySelect) {
      onCategorySelect(categoryId);
    }
  };

  if (loading) return <p className="loading">جاري التحميل...</p>;
  if (categories.length === 0) return <p className="no-categories">لا توجد فئات متاحة</p>;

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
