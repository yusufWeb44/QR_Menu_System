import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom"; 
import "./CategoriesPage.css";
import mockData from "../../mockDatabase.json";

import Header from "../../components/Common/Header/Header";
import SearchField from "../../components/Customer/SearchField/Search-field";
import CategoryList from "../../components/Customer/categoriesItems/CategoryList";
import ItemCardList from "../../components/Customer/ItemCard/ItemCardList";

interface CategoriesPageProps {
  restaurantId: number;
  branchId: number;
}

export default function CategoriesPage({ restaurantId, branchId }: CategoriesPageProps) {
  const [searchParams] = useSearchParams(); 
  const categoryIdFromURL = searchParams.get("category"); 
  
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [categoryName, setCategoryName] = useState<string>("المنتجات");
  const [searchQuery, setSearchQuery] = useState("");

  // تحديث الـ selectedCategory من الـ URL
  useEffect(() => {
    if (categoryIdFromURL) {
      const id = parseInt(categoryIdFromURL);
      setSelectedCategory(id);
      
      const category = mockData.menu_categories.find(
        (cat) => cat.category_id === id && cat.branch_id === branchId
      );
      
      if (category) {
        setCategoryName(category.category_name);
      }
    } else {
      // إذا ما في category في الـ URL، نرجع للحالة الافتراضية
      setSelectedCategory(null);
      setCategoryName("المنتجات");
    }
  }, [categoryIdFromURL, branchId]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleAddToCart = (itemId: number) => {
    console.log("🛒 تمت إضافة المنتج رقم:", itemId);
  };

  const handleCategorySelect = (id: number) => {
    setSelectedCategory(id);
    
    const category = mockData.menu_categories.find(
      (cat) => cat.category_id === id && cat.branch_id === branchId
    );
    
    if (category) {
      setCategoryName(category.category_name);
    }
  };

  console.log("Selected Category ID:", selectedCategory); // للتأكد

  return (
    <div className="container">
      <Header branch_id={branchId} restaurant_id={restaurantId} />

      <section className="categories-slider">
        <CategoryList
          branch_id={branchId}
          onCategorySelect={handleCategorySelect}
          selectedCategoryId={selectedCategory}
        />
      </section>

      <section className="search-container">
        <h1 className="categories-search-name">{categoryName}</h1>
        <SearchField onSearch={handleSearch} />
      </section>

      <section className="Items-container">
        <ItemCardList
          branch_id={branchId}
          category_id={selectedCategory ?? undefined}
          onAddToCart={handleAddToCart}
          searchQuery={searchQuery}
        />
      </section>
    </div>
  );
}