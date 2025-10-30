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
  return (
    <article 
      className={`category-card ${isActive ? 'active' : ''}`}
      onClick={() => onClick?.(category_id)}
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