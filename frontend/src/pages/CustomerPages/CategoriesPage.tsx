import { useState, useEffect } from "react";
import { useSearchParams, useParams } from "react-router-dom";
import "./CategoriesPage.css";

import Header from "../../components/Common/Header/Header";
import SearchField from "../../components/Customer/SearchField/Search-field";
import CategoryList from "../../components/Customer/categoriesItems/CategoryList";
import ItemCardList from "../../components/Customer/ItemCard/ItemCardList";
import MealModal from "../../components/Customer/MealModal/MealModal";

import { MenuCategoriesAPI } from "../../api/menuCategoriesAPI";

export default function CategoriesPage() {
  const [searchParams] = useSearchParams();
  const { restaurantId, branchId } = useParams(); // 🔹 جلب القيم من الرابط مثل /menu/:restaurantId/:branchId
  const categoryIdFromURL = searchParams.get("category");

  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [categoryName, setCategoryName] = useState<string>("المنتجات");
  const [searchQuery, setSearchQuery] = useState("");

  const [selectedMeal, setSelectedMeal] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const fetchCategoryName = async () => {
      if (!branchId) return;

      if (categoryIdFromURL) {
        const id = parseInt(categoryIdFromURL);
        setSelectedCategory(id);
        try {
          const category = await MenuCategoriesAPI.getById(Number(branchId), id);
          setCategoryName(category?.category_name || "المنتجات");
        } catch {
          setCategoryName("المنتجات");
        }
      } else {
        setSelectedCategory(null);
        setCategoryName("المنتجات");
      }
    };
    fetchCategoryName();
  }, [categoryIdFromURL, branchId]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleAddToCart = (itemId: number) => {
    console.log("🛒 تمت إضافة المنتج رقم:", itemId);
  };

  const handleCategorySelect = async (id: number) => {
    if (!branchId) return;

    setSelectedCategory(id);
    try {
      const category = await MenuCategoriesAPI.getById(Number(branchId), id);
      setCategoryName(category?.category_name || "المنتجات");
    } catch {
      setCategoryName("المنتجات");
    }
  };

  const openMealModal = (meal: any) => {
    setSelectedMeal(meal);
    setIsModalOpen(true);
  };

  return (
    <div className="container">
      <Header branch_id={Number(branchId)} restaurant_id={Number(restaurantId)} />

      <section className="categories-slider1">
        <CategoryList
          branch_id={Number(branchId)}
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
          branch_id={Number(branchId)}
          category_id={selectedCategory ?? undefined}
          onAddToCart={handleAddToCart}
          searchQuery={searchQuery}
          openMealModal={openMealModal}
        />
      </section>

      <MealModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        meal={selectedMeal}
      />
    </div>
  );
}