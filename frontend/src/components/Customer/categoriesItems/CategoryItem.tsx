import './categoryItem.css';

interface CategoryItemProps {
  id: string;
  name: string;
  icon: string;
}

export default function CategoryItem({name, icon }: CategoryItemProps) {
  return (
    <article className="category-card">
        <div className="bc-icon">
          <span className="category-icon">
          <img src={icon} alt={name} />
        </span>
        </div>
        <h3 className="category-name">{name}</h3>
    </article>
  );
}