import { useNavigate, useParams } from 'react-router-dom';
import './categoryItem.css';

interface CategoryItemProps {
  category_id: number;
  category_name: string;
  category_image: string;
  isActive?: boolean;
  isSelected?: boolean;
  onClick?: (categoryId: number) => void;
}

export default function CategoryItem({
  category_id,
  category_name,
  category_image,
  isActive = false,
  isSelected = false,
  onClick
}: CategoryItemProps) {
  const navigate = useNavigate();
  const { restaurantSlug, branchId } = useParams(); // 🟢 نقرأ البيانات من الرابط

  const handleClick = () => {
    if (onClick) {
      onClick(category_id);
    }

    // 🟢 ننتقل لمسار المطعم والفئة المختارة
    navigate(`/r/${restaurantSlug}/${branchId}/categories?category=${category_id}`);
  };

  // 🟡 بناء الكلاسات
  const cardClasses = [
    'category-card',
    isActive && 'active',
    isSelected && 'selected'
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <article className={cardClasses} onClick={handleClick}>
      <div className="bc-icon">
        <span className="category-icon">
          <img
           src={category_image} 
           alt={category_name} 
           loading="lazy"
           decoding="async"
           />
        </span>
      </div>
      <h3 className="category-name">{category_name}</h3>
    </article>
  );
}