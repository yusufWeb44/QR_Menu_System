import { X } from 'lucide-react';
import SpecialMeals from '../SpecialMeals/SpecialMeals';
import './MealModal.css'

interface MealModalProps {
  isOpen: boolean;
  onClose: () => void;
  meal: {
    id: number;
    name: string;
    image: string;
    description: string;
    price: number;
    discount: number;
  } | null;
}

export default function MealModal({ isOpen, onClose, meal }: MealModalProps) {
  if (!isOpen || !meal) return null;

  return (
    <>

      <div 
        className="modal-overlay" 
        onClick={onClose}
        
      >

        <div 
          className="modal-content"
          onClick={(e) => e.stopPropagation()} // منع إغلاق المودال عند الضغط عليه
          
        >
          <button
            onClick={onClose}
            
          >
            <X size={24} color="#333" />
          </button>

          <SpecialMeals
            id={meal.id}
            name={meal.name}
            pic={meal.image}
            about={meal.description}
            cnt={1}
            price={meal.price}
            discount={meal.discount}
          />
        </div>
      </div>
    </>
  );
}