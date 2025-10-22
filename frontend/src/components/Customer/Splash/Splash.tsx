import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Splash.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBellConcierge } from '@fortawesome/free-solid-svg-icons';

const Loading = () => {
  const navigate = useNavigate();
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
<<<<<<< HEAD
      navigate('/language');
    }, 1000);
=======
      setFadeOut(true); // 🔹 
      setTimeout(() => {
        navigate('/language'); 
      }, 700);
    }, 1500); 
>>>>>>> fd51527384bac8f10bb70b5fee5abed81d028d31

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <main className={`loading-screen ${fadeOut ? 'fade-out' : ''}`}>
      <div className="loading-container">
        <div className="loading-bar">
          <FontAwesomeIcon className="loading-ring" icon={faBellConcierge} />
        </div>
      </div>
    </main>
  );
};

export default Loading;
