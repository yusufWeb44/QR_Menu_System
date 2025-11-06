import { useState, useEffect } from "react";
import ItemCard from "./ItemCard";
import { MenuItemsAPI } from "../../../../api/menuItemsAPI";
import { MenuCategoriesAPI } from "../../../../api/menuCategoriesAPI";
import "./itemCard.css";

interface ItemCardListProps {
  branch_id: number;
  category_id?: number; // اختياري لتصفية الأصناف حسب الفئة
  onAddToCart?: (itemId: number) => void;
  searchQuery?: string; // ✅ مضاف
  openMealModal: (meal: any) => void;
}

interface MenuItem {
  item_id: number;
  category_id: number;
  item_name: string;
  item_description: string;
  item_price: number;
  item_image: string;
  is_active: boolean;
}

export default function ItemCardList({
  branch_id,
  category_id,
  onAddToCart,
  searchQuery = "",
  openMealModal
}: ItemCardListProps) {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchItems() {
      try {
        setLoading(true);

        // 🔹 الخطوة 1: جلب الفئات الخاصة بالفرع
        const categories = await MenuCategoriesAPI.getByBranchId(branch_id);
        const branchCategories = categories.map((cat: any) => cat.category_id);

        let allItems: MenuItem[] = [];

        // 🔹 الخطوة 2: جلب الأصناف من كل فئة
        for (const catId of branchCategories) {
          const res = await MenuItemsAPI.getByCategoryId(catId);
          if (res.data && Array.isArray(res.data)) {
            allItems = [...allItems, ...res.data];
          }
        }

        // 🔹 الخطوة 3: تصفية حسب الفئة المحددة
        let filtered = allItems.filter((item) => item.is_active);
        if (category_id) {
          filtered = filtered.filter((item) => item.category_id === category_id);
        }

        // 🔹 الخطوة 4: تصفية حسب البحث
        if (searchQuery.trim() !== "") {
          const query = searchQuery.toLowerCase();
          filtered = filtered.filter(
            (item) =>
              item.item_name.toLowerCase().includes(query) ||
              item.item_description.toLowerCase().includes(query)
          );
        }

        setItems(filtered);
      } catch (error) {
        console.error("❌ خطأ في تحميل الأصناف:", error);
        setItems([]);
      } finally {
        setLoading(false);
      }
    }

    if (branch_id) fetchItems();
  }, [branch_id, category_id, searchQuery]);

  if (loading) {
    return <p className="loading">جاري تحميل الأصناف...</p>;
  }

  if (items.length === 0) {
    return <p className="no-items">لا توجد أصناف متاحة</p>;
  }

  return (
    <div className="itemCardList-container">
      {items.map((item) => (
        <ItemCard
          key={item.item_id}
          item_id={item.item_id}
          item_name={item.item_name}
          item_description={item.item_description}
          item_price={item.item_price}
          item_image={item.item_image}
          onAddToCart={onAddToCart}
          openMealModal={openMealModal}
        />
      ))}
    </div>
  );
}