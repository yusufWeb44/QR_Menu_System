import { Link } from 'react-router-dom';
import { useState } from 'react';
import logoImg from '../../../assets/images/لوغو المطعم.png'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCartShopping, faLanguage, faMap, faCircleInfo } from '@fortawesome/free-solid-svg-icons'; 
import InfoPage from './infoPage'; // استيراد الكومبوننت
import './Header.css'

export default function Header(){
  const [isInfoOpen, setIsInfoOpen] = useState(false);

  return(
    <>
      <div className="header-container">
        <header>
          <ul className="header-content">
            <div className='header-icons'>
              <Link to="/cartPage">
                <li><FontAwesomeIcon icon={faCartShopping} /></li>
              </Link>
              <Link to="/languageSelector">
                <li><FontAwesomeIcon icon={faLanguage} /></li>
              </Link>
              <Link to="/map">
                 <li><FontAwesomeIcon icon={faMap} /></li> 
              </Link>   
              <li onClick={() => setIsInfoOpen(true)}>
                <FontAwesomeIcon icon={faCircleInfo} />
              </li>
            </div>
            <div className='logo-container'>
              <Link to="/">
                <li><img className="logo" src={logoImg} alt="Logo" /></li>
              </Link>
            </div>
          </ul>
        </header>
      </div>

      <InfoPage 
        isOpen={isInfoOpen}
        onClose={() => setIsInfoOpen(false)}
      />
    </>
  );
}