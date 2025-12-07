import { useState, useEffect, useRef, useCallback } from "react";
import ItemCard from "./ItemCard";
import { MenuItemsAPI } from "../../../../api/menuItemsAPI";
import "./itemCard.css";

interface ItemCardListProps {
  branch_id: number;
  category_id?: number;
  onAddToCart?: (itemId: number) => void;
  searchQuery?: string;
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
  category_id,
  onAddToCart,
  searchQuery = "",
  openMealModal
}: ItemCardListProps) {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [visibleCount, setVisibleCount] = useState(10); // 🔥 نعرض 10 عناصر فقط بالبداية
  const [loading, setLoading] = useState(true);

  const loaderRef = useRef<HTMLDivElement | null>(null);

  // ========== تحميل الأصناف ==========
  useEffect(() => {
    async function fetchItems() {
      if (!category_id) return;

      setLoading(true);
      setVisibleCount(10); // إعادة ضبط العرض عند تغيير التصنيف

      try {
        const res = await MenuItemsAPI.getByCategoryId(category_id);

        let filtered: MenuItem[] = res.data.filter((item: MenuItem) => item.is_active);

        // 🔍 البحث
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          filtered = filtered.filter(
            (item) =>
              item.item_name.toLowerCase().includes(q) ||
              item.item_description.toLowerCase().includes(q)
          );
        }

        setItems(filtered);
      } catch (err) {
        console.error("❌ خطأ تحميل العناصر:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchItems();
  }, [category_id, searchQuery]);

  // ========== INFINITE SCROLL ==========
  const handleObserver = useCallback(
    (entries: IntersectionObserverEntry[]) => {
      const target = entries[0];

      if (target.isIntersecting) {
        setVisibleCount((prev) => prev + 10); // 🔥 حمل 10 إضافية
      }
    },
    []
  );

  useEffect(() => {
    const option = {
      root: null,
      rootMargin: "20px",
      threshold: 1.0
    };

    const observer = new IntersectionObserver(handleObserver, option);

    if (loaderRef.current) observer.observe(loaderRef.current);

    return () => {
      if (loaderRef.current) observer.unobserve(loaderRef.current);
    };
  }, [handleObserver]);

  // ========== الحالة عند التحميل ==========
  if (loading) {
    return <p className="loading">جاري تحميل الأصناف...</p>;
  }

  if (items.length === 0) {
    return <p className="no-items">لا توجد أصناف متاحة</p>;
  }

  return (
    <>
      <div className="itemCardList-container">
        {items.slice(0, visibleCount).map((item) => (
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

      {/* عنصر التحميل */}
      <div ref={loaderRef} style={{ height: "40px" }}>
        {visibleCount < items.length && (
          <p className="loading">جاري تحميل المزيد...</p>
        )}
      </div>
    </>
  );
}
