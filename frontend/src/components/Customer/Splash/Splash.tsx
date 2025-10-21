import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Splash.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBellConcierge } from '@fortawesome/free-solid-svg-icons'; 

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
    }, 100000000000000000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <main className="loading-screen">
      <div className="loading-container">
        <div className="loading-icon">
            <FontAwesomeIcon className='loading-ring' icon={faBellConcierge} /> {/* استخدام الأيقونة هنا */}
        </div>
      </div>
    </main>
  );
};

export default Loading;
