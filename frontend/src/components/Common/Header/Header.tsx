import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCartShopping, faLanguage, faBars, faUser } from '@fortawesome/free-solid-svg-icons';
import { useNavigate } from 'react-router-dom';
import './Header.css';

interface HeaderProps {
  cartItemsCount?: number;
}

export default function Header({ cartItemsCount = 0 }: HeaderProps) {
  const navigate = useNavigate();

  return (
    <header className="header-container">
      <div className="header-content">
        {/* Logo */}
        <div className="logo-container" onClick={() => navigate('/')}>
          <img src="/logo.png" alt="Mini Crunch" className="logo" />
        </div>

        {/* Icons */}
        <div className="header-icons">
          {/* Cart Icon */}
          <div className="icon-wrapper cart-wrapper" onClick={() => navigate('/cart')}>
            <FontAwesomeIcon icon={faCartShopping} className="header-icon" />
            {cartItemsCount > 0 && (
              <span className="cart-badge">{cartItemsCount}</span>
            )}
          </div>

          {/* Language Icon */}
          <div className="icon-wrapper" onClick={() => {}}>
            <FontAwesomeIcon icon={faLanguage} className="header-icon" />
          </div>

          {/* Menu Icon */}
          <div className="icon-wrapper" onClick={() => {}}>
            <FontAwesomeIcon icon={faBars} className="header-icon" />
          </div>

          {/* User Icon */}
          <div className="icon-wrapper user-wrapper" onClick={() => navigate('/profile')}>
            <FontAwesomeIcon icon={faUser} className="header-icon" />
          </div>
        </div>
      </div>
    </header>
  );
}