import { useState, useEffect } from "react";
import "./HeroSection.css";
import mockData from "../../../mockDatabase.json";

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

  // 🔹 تحميل البانرات الخاصة بالمطعم
  useEffect(() => {
    const allBanners = (mockData.hero_banners || []) as HeroBanner[];
    const filtered = allBanners
      .filter((b) => b.restaurant_id === restaurant_id)
      .sort((a, b) => a.display_order - b.display_order);
    setBanners(filtered);
    setCurrentIndex(0);
  }, [restaurant_id]);

  // 🔹 الانتقال التلقائي كل 10 ثوانٍ
  useEffect(() => {
    if (banners.length === 0) return;

    const interval = setInterval(() => {
      handleNext();
    }, 10000);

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
          <h2 className="hero-title">{currentBanner.title}</h2>
          <p className="hero-description">{currentBanner.description}</p>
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