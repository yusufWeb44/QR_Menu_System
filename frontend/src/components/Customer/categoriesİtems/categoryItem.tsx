import { Link } from 'react-router-dom';
import './categoryItem.css';

interface CategoryItemProps {
  id: string;
  name: string;
  icon: string;
}

export default function CategoryItem({ id, name, icon }: CategoryItemProps) {
  return (
    <article className="category-card">
      <Link to={`/category/${id}`} className="category-link">
        <div className="bc-icon">
          <div className="category-icon">
          <img src={icon} alt={name} />
        </div>
        </div>
        <h3 className="category-name">{name}</h3>
      </Link>
    </article>
  );
}