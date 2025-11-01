import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCartShopping, faLanguage, faMap, faCircleInfo } from '@fortawesome/free-solid-svg-icons'; 
import InfoPage from './infoPage';
import './Header.css';
import mockData from '../../../mockDatabase.json';

interface HeaderProps {
  restaurant_id: number;
  branch_id: number;
}

export default function Header({ restaurant_id, branch_id }: HeaderProps) {
  const [isInfoOpen, setIsInfoOpen] = useState(false);
  const [branchInfo, setBranchInfo] = useState({
    branch_address: '',
    branch_phone: '',
    restaurant_email: '',
    branch_workingHours: [
      { day: "الإثنين - الجمعة", hours: "09:00 - 23:00" },
      { day: "السبت - الأحد", hours: "10:00 - 00:00" }
    ]
  });
  const [restaurantLogo, setRestaurantLogo] = useState('');

  useEffect(() => {
    // جلب بيانات الفرع
    const branch = (mockData.branches || []).find(b => b.branch_id === branch_id);
    const restaurant = (mockData.restaurants || []).find(r => r.restaurant_id === restaurant_id);
    const restaurantConfig = (mockData.restaurant_config || []).find(c => c.restaurant_id === restaurant_id);

    if (branch && restaurant) {
      setBranchInfo(prev => ({
        ...prev,
        branch_address: branch.branch_address,
        branch_phone: branch.branch_phone,
        restaurant_email: restaurant.restaurant_email
      }));
    }

    if (restaurantConfig) {
      setRestaurantLogo(restaurantConfig.restaurant_logo);
    }
  }, [branch_id, restaurant_id]);

  return (
    <>
      <div className="header-container">
        <header>
          <ul className="header-content">
            <div className='header-icons'>
              <Link 
                to="/cartPage" 
                state={{ branch_phone: branchInfo.branch_phone }}
              >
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
                <li>
                  {restaurantLogo && <img className="logo" src={restaurantLogo} alt="Logo" />}
                </li>
              </Link>
            </div>
          </ul>
        </header>
      </div>

      <InfoPage 
        isOpen={isInfoOpen}
        onClose={() => setIsInfoOpen(false)}
        branch_address={branchInfo.branch_address}
        branch_phone={branchInfo.branch_phone}
        branch_workingHours={branchInfo.branch_workingHours}
        restaurant_email={branchInfo.restaurant_email}
      />
    </>
  );
}
