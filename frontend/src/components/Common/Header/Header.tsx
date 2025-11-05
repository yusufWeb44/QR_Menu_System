import { Link, useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCartShopping, faLanguage, faMap, faCircleInfo } from '@fortawesome/free-solid-svg-icons';
import InfoPage from './infoPage';
import './Header.css';
import { BranchesAPI } from '../../../api/branchesAPI';
import { RestaurantConfigAPI } from '../../../api/restaurant_configAPI';
import { RestaurantsAPI } from '../../../api/restaurantsAPI';

export default function Header() {
  const { branchId } = useParams<{ branchId: string }>();
  const [isInfoOpen, setIsInfoOpen] = useState(false);
  const [branchInfo, setBranchInfo] = useState<any>(null);
  const [restaurantLogo, setRestaurantLogo] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [restaurantSlug, setRestaurantSlug] = useState<string | null>(null);

  useEffect(() => {
    if (!branchId) return;

    async function fetchData() {
      setLoading(true);
      try {
        // جلب بيانات الفرع فقط باستخدام branchId
        const branchRes = await BranchesAPI.getById(Number(branchId));
        const branch = branchRes.data;

        if (!branch) {
          setBranchInfo(null);
          return;
        }

        setBranchInfo(branch);

        try {
        const configRes = await RestaurantConfigAPI.getByRestaurantId(branch.restaurant_id);
        console.log('Restaurant Config Response:', configRes.data);

        // تعديل لجلب القيمة سواء كانت في مصفوفة أو كائن مباشر
        const configData = Array.isArray(configRes.data) ? configRes.data[0] : configRes.data;
        const logoUrl = configData?.restaurant_logo;
        console.log('Logo URL:', logoUrl);

        // إضافة رابط السيرفر الكامل للصورة
        if (logoUrl) {
          setRestaurantLogo(`http://localhost:5000${logoUrl}`);
        } else {
          setRestaurantLogo(null);
        }
        } catch (error) {
          console.error('Error fetching config:', error);
          setRestaurantLogo(null);
        }

        try {
          const basicRes = await RestaurantsAPI.getBasicInfo(branch.restaurant_id);
          setRestaurantSlug(basicRes.data?.restaurant_slug ?? null);
        } catch {
          setRestaurantSlug(null);
        }
          
      } catch (error) {
        console.error('Error fetching branch info:', error);
        setBranchInfo(null);
        setRestaurantLogo(null);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [branchId]);

  if (loading) return <div className="header-container"><p>جارٍ التحميل...</p></div>;
  if (!branchInfo) return <div className="header-container"><p>الفرع غير موجود</p></div>;

  return (
    <>
      <div className="header-container">
        <header>
          <ul className="header-content">
            <div className="header-icons">
              <Link to={`/r/${restaurantSlug}/${branchId}/cart`} state={{ branch_phone: branchInfo.branch_phone }}>
                <li><FontAwesomeIcon icon={faCartShopping} /></li>
              </Link>
              <Link to={`/r/${branchId}/languageSelector`}>
                <li><FontAwesomeIcon icon={faLanguage} /></li>
              </Link>
              <Link to={`/r/${restaurantSlug}/${branchId}/map`}>
                <li><FontAwesomeIcon icon={faMap} /></li>
              </Link>
              <li onClick={() => setIsInfoOpen(true)}>
                <FontAwesomeIcon icon={faCircleInfo} />
              </li>
            </div>

            <div className="logo-container">
              <Link to={`/r/${restaurantSlug}/${branchId}/home`}>
                <li>
                  {restaurantLogo ? (
                    <img className="logo" src={restaurantLogo} alt="Restaurant Logo" />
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
        branch_address={branchInfo.branch_address || ''}
        branch_phone={branchInfo.branch_phone || ''}
        branch_workingHours={branchInfo.branch_work_days || ''}
        restaurant_email={branchInfo.restaurant_email || ''}
      />
    </>
  );

}