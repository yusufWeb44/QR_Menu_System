import { useNavigate } from 'react-router-dom';
import './categoryItem.css';

interface CategoryItemProps {
  category_id: number;
  category_name: string;
  category_image: string;
  isActive?: boolean;
  onClick?: (categoryId: number) => void;
}

export default function CategoryItem({
  category_id,
  category_name,
  category_image,
  isActive = false,
  onClick
}: CategoryItemProps) {
  const navigate = useNavigate();
  
  const handleClick = () => {
  onClick?.(category_id);
  navigate(`/categories?category=${category_id}`); 
};

  return (
    <article 
      className={`category-card ${isActive ? 'active' : ''}`}
      onClick={handleClick}
    >
      <div className="bc-icon">
        <span className="category-icon">
          <img src={category_image} alt={category_name} />
        </span>
      </div>
      <h3 className="category-name">{category_name}</h3>
    </article>
  );
}