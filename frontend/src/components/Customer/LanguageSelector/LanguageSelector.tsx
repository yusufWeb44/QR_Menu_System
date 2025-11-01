import { useNavigate, useParams } from 'react-router-dom';
import './LanguageSelector.css';
import CIcon from "@coreui/icons-react";
import { cifUs, cifSa, cifTr } from "@coreui/icons";

export default function LanguageSelector() {
  const navigate = useNavigate();
  const { restaurantSlug, branchId } = useParams();

  const handleLanguageSelect = (language: string) => {
    console.log(`Selected language: ${language}`);
    localStorage.setItem('selectedLanguage', language);

    // ✅ التنقل الديناميكي إلى الصفحة الرئيسية لهذا المطعم والفرع
    navigate(`/r/${restaurantSlug}/${branchId}/home`);
  };

  return (
    <div className="language-container">
      <div className="language-title">
        <h1>اختر اللغة</h1>
      </div>

      <div className="language-options">
        <button 
          className="language-button"
          onClick={() => handleLanguageSelect('ar')}
        >
          العربية <CIcon icon={cifSa} className='button-emoji-Ae'/> 
        </button>

        <button 
          className="language-button"
          onClick={() => handleLanguageSelect('en')}
        >
          English <CIcon icon={cifUs} className='button-emoji-Us'/> 
        </button>

        <button 
          className="language-button"
          onClick={() => handleLanguageSelect('tr')}
        >
          Türkçe <CIcon icon={cifTr} className='button-emoji-Tr'/>
        </button>
      </div>
    </div>
  );
}