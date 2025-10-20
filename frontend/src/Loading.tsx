import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Loading.css';

/**
 * Loading Component - صفحة التحميل
 * يتم عرضها عند فتح التطبيق وتوجه تلقائياً للصفحة الرئيسية
 */
const Loading = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Redirect to home page after 2 seconds
    const timer = setTimeout(() => {
      navigate('/home');
    }, 2000);

    // Cleanup timer on component unmount
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <main className="loading-screen">
      <div className="loading-container">
        {/* Loading Icon */}
        <div className="loading-icon">
          <img 
            src="/assets/icons/dish-loading.svg" 
            alt="تحميل القائمة" 
            className="dish-icon" 
          />
        </div>

        {/* Loading Text */}
        <div className="loading-text">
          <p>جاري تحميل القائمة</p>
        </div>

        {/* Loading Spinner */}
        <div className="loading-spinner"></div>
      </div>
    </main>
  );
};

export default Loading;