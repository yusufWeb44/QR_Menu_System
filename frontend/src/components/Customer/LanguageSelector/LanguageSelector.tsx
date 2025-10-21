import { useNavigate } from 'react-router-dom';

export default function LanguageSelector() {
  const navigate = useNavigate();

  const handleLanguageSelect = (language: string) => {
    console.log(`Selected language: ${language}`);
    localStorage.setItem('selectedLanguage', language);
    navigate('/home'); // بعد اختيار اللغة انتقل للهوم
  };

  return (
    <main className="language-selector-screen">
      <div className="language-container">
        <div className="language-title">
          <h1>اختر اللغة</h1>
        </div>

        <div className="language-options">
          <button 
            className="language-button"
            onClick={() => handleLanguageSelect('ar')}
          >
            العربية
          </button>

          <button 
            className="language-button"
            onClick={() => handleLanguageSelect('en')}
          >
            English
          </button>

          <button 
            className="language-button"
            onClick={() => handleLanguageSelect('tr')}
          >
            Türkçe
          </button>
        </div>
      </div>
    </main>
  );
}
