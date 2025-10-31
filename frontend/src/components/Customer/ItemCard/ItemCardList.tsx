import { useState, useEffect } from "react";
import ItemCard from "./ItemCard";
import mockData from "../../../mockDatabase.json";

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
  item_image_url: string;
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

  useEffect(() => {
    // 🔹 جلب الفئات الخاصة بالفرع
    const branchCategories = (mockData.menu_categories || [])
      .filter((cat) => cat.branch_id === branch_id)
      .map((cat) => cat.category_id);

    // 🔹 جلب الأصناف من الفئات التابعة لهذا الفرع
    let filteredItems = (mockData.menu_items || []).filter(
      (item) =>
        branchCategories.includes(item.category_id) && item.is_active
    );

    // 🔹 إذا تم تمرير category_id، نعرض فقط تلك الفئة
    if (category_id) {
      filteredItems = filteredItems.filter(
        (item) => item.category_id === category_id
      );
    }

    // 🔹 تصفية حسب البحث (اسم أو وصف)
    if (searchQuery.trim() !== "") {
      const query = searchQuery.toLowerCase();
      filteredItems = filteredItems.filter(
        (item) =>
          item.item_name.toLowerCase().includes(query) ||
          item.item_description.toLowerCase().includes(query)
      );
    }

    setItems(filteredItems);
  }, [branch_id, category_id, searchQuery]);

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
          item_image={item.item_image_url}
          onAddToCart={onAddToCart}
          openMealModal={openMealModal}
        />
      ))}
    </div>
  );
}
