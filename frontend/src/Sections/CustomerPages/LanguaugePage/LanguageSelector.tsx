import { useNavigate, useParams } from 'react-router-dom';
import './LanguageSelector.css';
import CIcon from "@coreui/icons-react";
import { cifUs, cifSa, cifTr } from "@coreui/icons";
import { useEffect, useState } from 'react';
import { BranchesAPI } from '../../../api/branchesAPI';

export default function LanguageSelector() {
  const navigate = useNavigate();
  const { restaurantSlug, branchId } = useParams();

  const [validBranch, setValidBranch] = useState<boolean | null>(null);
    
      useEffect(() => {
        async function fetchData() {
          try {
            const branchData = await BranchesAPI.getBySlugAndId(
              String(restaurantSlug),
              Number(branchId)
            );
          } catch (err) {
            console.error(err);
            setValidBranch(false);
          } 
        }
    
        if (restaurantSlug && branchId) fetchData();
      }, [restaurantSlug, branchId]);

      if (validBranch === false)
    return <p>⚠️ هذا الفرع - المطعم غير تابع لهذا الرابط أو غير موجود.</p>;
  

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
        >
          English <CIcon icon={cifUs} className='button-emoji-Us'/> 
        </button>

        <button 
          className="language-button"
        >
          Türkçe <CIcon icon={cifTr} className='button-emoji-Tr'/>
        </button>
      </div>
    </div>
  );
}