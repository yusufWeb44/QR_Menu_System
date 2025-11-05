import { useState, useEffect } from "react";
import "./BannersList.css";
import { HeroBannersAPI } from "../../../../api/hero_bannersAPI";

interface HeroBanner {
  banner_id: number;
  restaurant_id: number;
  title: string;
  description: string;
  banner_image_url: string;
  display_order: number;
}

interface HeroSectionProps {
  restaurant_id: number;
}

export default function HeroSection({ restaurant_id }: HeroSectionProps) {
  const [banners, setBanners] = useState<HeroBanner[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  // 🔹 جلب البيانات من الـ API
  useEffect(() => {
    async function fetchBanners() {
      try {
        setLoading(true);
        const fetched = await HeroBannersAPI.getAllByRestaurantId(restaurant_id);
        // ترتيب الصور حسب display_order
        const sorted = fetched.sort(
          (a: HeroBanner, b: HeroBanner) => a.display_order - b.display_order
        );
        setBanners(sorted);
        setCurrentIndex(0);
      } catch (error) {
        console.error("❌ Error fetching hero banners:", error);
      } finally {
        setLoading(false);
      }
    }

    if (restaurant_id) fetchBanners();
  }, [restaurant_id]);

  // 🔹 الانتقال التلقائي كل 10 ثوانٍ
  useEffect(() => {
    if (banners.length === 0) return;
    const interval = setInterval(() => handleNext(), 10000);
    return () => clearInterval(interval);
  }, [banners, currentIndex]);

  const handlePrev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? banners.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex((prev) =>
      prev === banners.length - 1 ? 0 : prev + 1
    );
  };

  // 🔹 حالات التحميل أو عدم وجود بيانات
  if (loading) {
    return (
      <section className="hero-section empty">
        <p>جارِ تحميل الصور...</p>
      </section>
    );
  }

  if (banners.length === 0) {
    return (
      <section className="hero-section empty">
        <p>لا توجد صور متاحة لهذا المطعم.</p>
      </section>
    );
  }

  const currentBanner = banners[currentIndex];

  return (
    <section className="hero-section">
      <div
        className="hero-slide active"
        style={{ backgroundImage: `url(${currentBanner.banner_image_url})` }}
      >
        <div className="hero-overlay">
        {/* <h2 className="hero-title">{currentBanner.title}</h2>
          <p className="hero-description">{currentBanner.description}</p>*/}
          <h2 className="hero-title"></h2>
          <p className="hero-description"></p>
        </div>
      </div>

      {/* 🔸 أزرار التنقل */}
      <button className="arrow-btn left" onClick={handlePrev}>
        &#10094;
      </button>
      <button className="arrow-btn right" onClick={handleNext}>
        &#10095;
      </button>

      {/* 🔸 النقاط السفلية */}
      <div className="hero-dots">
        {banners.map((_, i) => (
          <span
            key={i}
            className={`dot ${i === currentIndex ? "active" : ""}`}
            onClick={() => setCurrentIndex(i)}
          />
        ))}
      </div>
    </section>
  );
}