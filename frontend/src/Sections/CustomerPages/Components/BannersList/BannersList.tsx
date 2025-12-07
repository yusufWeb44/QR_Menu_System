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
  const [imageLoaded, setImageLoaded] = useState(false);

  // 🔹 جلب البيانات
  useEffect(() => {
    async function fetchBanners() {
      try {
        setLoading(true);
        const fetched = await HeroBannersAPI.getAllByRestaurantId(restaurant_id);

        const sorted = fetched.sort(
          (a: HeroBanner, b: HeroBanner) => a.display_order - b.display_order
        );

        setBanners(sorted);
        setCurrentIndex(0);
        setImageLoaded(false);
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

  // 🔹 Preload للصورة التالية
  useEffect(() => {
    if (banners.length === 0) return;
    const nextIndex = currentIndex === banners.length - 1 ? 0 : currentIndex + 1;

    const img = new Image();
    img.src = banners[nextIndex].banner_image_url;
  }, [currentIndex, banners]);

  const handlePrev = () => {
    setImageLoaded(false);
    setCurrentIndex((prev) => (prev === 0 ? banners.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setImageLoaded(false);
    setCurrentIndex((prev) => (prev === banners.length - 1 ? 0 : prev + 1));
  };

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
      {/* صورة البانر الفعلية */}
      <img
        key={currentBanner.banner_id}
        src={currentBanner.banner_image_url}
        alt="Hero Banner"
        className={`hero-img ${imageLoaded ? "loaded" : ""}`}
        loading="lazy"
        onLoad={() => setImageLoaded(true)}
      />

      <div className="hero-overlay">
        <h2 className="hero-title">{/* optional */}</h2>
        <p className="hero-description">{/* optional */}</p>
      </div>

      {/* 🔹 أزرار */}
      <button className="arrow-btn left" onClick={handlePrev}>
        &#10094;
      </button>
      <button className="arrow-btn right" onClick={handleNext}>
        &#10095;
      </button>

      {/* 🔸 النقاط */}
      <div className="hero-dots">
        {banners.map((_, i) => (
          <span
            key={i}
            className={`dot ${i === currentIndex ? "active" : ""}`}
            onClick={() => {
              setImageLoaded(false);
              setCurrentIndex(i);
            }}
          />
        ))}
      </div>
    </section>
  );
}
