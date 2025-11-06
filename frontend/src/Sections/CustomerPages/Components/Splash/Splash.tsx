import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./Splash.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBellConcierge } from "@fortawesome/free-solid-svg-icons";

import { RestaurantConfigAPI } from "../../../../api/restaurant_configAPI";

const Splash = () => {
  const navigate = useNavigate();
  const { slug } = useParams(); // 🔹 slug من الرابط مثل /r/:slug
  const [fadeOut, setFadeOut] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRestaurantConfig = async () => {
      try {
        // 🔹 نجلب بيانات المطعم عبر slug
        const response = await RestaurantConfigAPI.getBySlug(slug || "jibo-burger");
        const config = response.data;

        if (config?.restaurant_id && config?.branch_id) {
          setTimeout(() => {
            setFadeOut(true);
            setTimeout(() => {
              navigate(`/r/${slug}/${config.branch_id}`);
            }, 700);
          }, 1500);
        } else {
          console.warn("⚠️ لم يتم العثور على بيانات صالحة للمطعم.");
          navigate("/not-found");
        }
      } catch (error) {
        console.error("❌ خطأ أثناء جلب بيانات المطعم:", error);
        navigate("/not-found");
      } finally {
        setLoading(false);
      }
    };

    fetchRestaurantConfig();
  }, [slug, navigate]);

  return (
    <main className={`loading-screen ${fadeOut ? "fade-out" : ""}`}>
      <div className="loading-container">
        <div className="loading-bar">
          <FontAwesomeIcon className="loading-ring" icon={faBellConcierge} />
        </div>
        {loading && <p className="loading-text">جارٍ تحميل إعدادات المطعم...</p>}
      </div>
    </main>
  );
};

export default Splash;