import { useState, useEffect } from "react";
import { MenuItemsAPI } from "../../../../api/menuItemsAPI";
import ItemCard from "../ItemList/ItemCard";
import "./CategoryPreviewList.css";

interface CategoryPreviewListProps {
  category_id: number;
  category_name: string;
  openMealModal: (meal: any) => void;
}

interface MenuItem {
  item_id: number;
  item_name: string;
  item_description: string;
  item_price: number;
  item_image: string;
  is_active: boolean;
}

export default function CategoryPreviewList({
  category_id,
  category_name,
  openMealModal
}: CategoryPreviewListProps) {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchItems() {
      try {
        const res = await MenuItemsAPI.getByCategoryId(category_id);
        const active = res.data.filter((item: MenuItem) => item.is_active);
        setItems(active.slice(0, 3)); // 👈 عرض 3 فقط
      } catch (e) {
        console.error("خطأ تحميل عناصر:", e);
      } finally {
        setLoading(false);
      }
    }

    fetchItems();
  }, [category_id]);

  const goToCategory = () => {
    window.location.href = `?category=${category_id}`;
  };

  if (loading) return null;
  if (items.length === 0) return null;

  return (
    <section className="category-preview-section">
      <div className="category-preview-header">
        <h3 className="category-preview-title">{category_name}</h3>
        <button className="show-more-btn" onClick={goToCategory}>
          عرض المزيد
        </button>
      </div>

      <div className="category-preview-items">
        {items.map((item) => (
          <ItemCard
            key={item.item_id}
            item_id={item.item_id}
            item_name={item.item_name}
            item_description={item.item_description}
            item_price={item.item_price}
            item_image={item.item_image}
            openMealModal={openMealModal}
          />
        ))}
      </div>
    </section>
  );
}
