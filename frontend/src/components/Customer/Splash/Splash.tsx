import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Splash.css';

/**
 * Loading Component - صفحة التحميل
 * يتم عرضها عند فتح التطبيق وتوجه تلقائياً لصفحة اختيار اللغة
 */
const Loading = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Redirect to language selection page after 2 seconds
    const timer = setTimeout(() => {
      navigate('/language');
    }, 2000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <main className="loading-screen">
      <div className="loading-container">
        <div className="loading-icon">
          <img 
            src="/assets/icons/dish-loading.svg" 
            alt="تحميل القائمة" 
            className="dish-icon" 
          />
        </div>
        <div className="loading-text">
          <p>جاري تحميل القائمة</p>
        </div>
        <div className="loading-spinner"></div>
      </div>
    </main>
  );
};

export default Loading;
