import { useState } from "react";
import "./CategoriesPage.css";

import Header from "../../components/Common/Header/Header";
import SearchField from "../../components/Customer/SearchField/Search-field";
import CategoryList from "../../components/Customer/categoriesItems/CategoryList";
import ItemCardList from "../../components/Customer/ItemCard/ItemCardList";

interface CategoriesPageProps {
  restaurantId: number;
  branchId: number;
}

export default function CategoriesPage({ restaurantId, branchId }: CategoriesPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  // 🔹 البحث
  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  // 🔹 إضافة إلى السلة
  const handleAddToCart = (itemId: number) => {
    console.log("🛒 تمت إضافة المنتج رقم:", itemId);
  };

  return (
    <div className="container">
      <Header branch_id={branchId} restaurant_id={restaurantId} />

      {/* 🔸 شريط الفئات */}
      <section className="categories-slider">
        <CategoryList
          branch_id={branchId}
          onCategorySelect={(id) => setSelectedCategory(id)}
        />
      </section>

      {/* 🔸 حقل البحث */}
      <section className="search-container">
        <h1 className="categories-search-name">المنتجات</h1>
        <SearchField onSearch={handleSearch} />
      </section>

      {/* 🔸 قائمة المنتجات */}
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