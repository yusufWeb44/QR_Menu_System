import { useState, useEffect } from "react";
import { useSearchParams, useParams } from "react-router-dom";
import "./CategoriesPage.css";

import SearchField from "../Components/SearchField/Search-field";
import CategoryList from "../Components/CategoryList/CategoryList";
import ItemCardList from "../Components/ItemList/ItemCardList";
import MealModal from "../Components/MealModal/MealModal";

import { MenuCategoriesAPI } from "../../../api/menuCategoriesAPI";
import { BranchesAPI } from "../../../api/branchesAPI";
import Header from "../Components/Common/Header/Header";
import { useRestaurantTheme } from "../../../theme";

export default function CategoriesPage() {
  const [searchParams] = useSearchParams();
  const { restaurantSlug, branchId } = useParams();
  const categoryIdFromURL = searchParams.get("category");

  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [categoryName, setCategoryName] = useState<string>("المنتجات");
  const [searchQuery, setSearchQuery] = useState("");

  const [selectedMeal, setSelectedMeal] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

    const [validBranch, setValidBranch] = useState<boolean | null>(null);
  
    useEffect(() => {
      async function fetchData() {
        try {
          const branchData = await BranchesAPI.getBySlugAndId(
            String(restaurantSlug),
            Number(branchId)
          );
        } catch (err) {
          console.error(err);
          setValidBranch(false);
        } 
      }
  
      if (restaurantSlug && branchId) fetchData();
    }, [restaurantSlug, branchId]);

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
      useRestaurantTheme(restaurantSlug || '#1A8A8A');
    
  if (validBranch === false)
    return <p>⚠️ هذا الفرع - المطعم غير تابع لهذا الرابط أو غير موجود.</p>;

  return (
    <div className="container">
      <Header/>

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