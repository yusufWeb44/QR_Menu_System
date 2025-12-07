import { Link } from 'react-router-dom';
import { useState, useCallback } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCartShopping, faLanguage, faMap, faCircleInfo } from '@fortawesome/free-solid-svg-icons';
import InfoPage from './infoPage';
import './Header.css';
import { useRestaurant } from '../../../../../contexts/RestaurantContext';
import { useHeaderData } from '../../../../../hooks/useHeaderData';
import { useCartDrawer } from "../../../../../contexts/CartDrawerContext";

export default function Header() {
  const [isInfoOpen, setIsInfoOpen] = useState(false);
  const { openCart } = useCartDrawer();

  const { branchId, restaurantSlug, branchData, isLoading: contextLoading, error: contextError } = useRestaurant();
  const { data: headerData, isLoading: headerLoading } = useHeaderData(branchId?.toString());

  const handleMapClick = useCallback(() => {
    if (branchData?.branch_address) {
      const address = encodeURIComponent(branchData.branch_address);
      window.open(`https://www.google.com/maps?q=${address}`, '_blank', 'noopener,noreferrer');
    }
  }, [branchData?.branch_address]);

  if (contextLoading || headerLoading) return null;
  if (contextError || !branchData) return null;

  return (
    <>
      <div className="header-container">
        <header>
          <ul className="header-content">
            <div className="header-icons">
              <li onClick={openCart}>
                <FontAwesomeIcon icon={faCartShopping} />
              </li>

              <Link to={`/r/${restaurantSlug}/${branchId}`}>
                <li><FontAwesomeIcon icon={faLanguage} /></li>
              </Link>

              <li onClick={handleMapClick}>
                <FontAwesomeIcon icon={faMap} />
              </li>

              <li onClick={() => setIsInfoOpen(true)}>
                <FontAwesomeIcon icon={faCircleInfo} />
              </li>
            </div>

            <div className="logo-container">
              <Link to={`/r/${restaurantSlug}/${branchId}/home`}>
                <li>
                  {headerData?.restaurantLogo ? (
                    <img className="logo" src={headerData.restaurantLogo} alt="logo" loading="lazy" />
                  ) : (
                    <div className="logo-placeholder">Logo</div>
                  )}
                </li>
              </Link>
            </div>
          </ul>
        </header>
      </div>

      <InfoPage
        isOpen={isInfoOpen}
        onClose={() => setIsInfoOpen(false)}
        branch_address={branchData.branch_address || ""}
        branch_phone={branchData.branch_phone || ""}
        branch_workingHours={branchData.branch_work_days || ""}
        restaurant_email={branchData.restaurant_email || ""}
      />
    </>
  );
}
