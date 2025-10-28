import './categoryItem.css';

interface CategoryItemProps {
  id: string;
  name: string;
  icon: string;
  isActive?: boolean;
  onClick?: () => void;
}

export default function CategoryItem({ name, icon, isActive = false, onClick }: CategoryItemProps) {
  return (
    <article 
      className={`category-card ${isActive ? 'active' : ''}`}
      onClick={onClick}
    >
      <div className="bc-icon">
        <span className="category-icon">
          <img src={icon} alt={name} />
        </span>
      </div>
      <h3 className="category-name">{name}</h3>
    </article>
  );
}