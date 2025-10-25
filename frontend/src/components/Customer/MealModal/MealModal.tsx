import { X } from 'lucide-react';
import SpecialMeals from '../SpecialMeals/SpecialMeals';
import './MealModal.css';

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
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.7)',
          zIndex: 999,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px'
        }}
      >

        <div 
          className="modal-content"
          onClick={(e) => e.stopPropagation()} // منع إغلاق المودال عند الضغط عليه
          style={{
            backgroundColor: 'white',
            borderRadius: '16px',
            maxWidth: '600px',
            width: '100%',
            maxHeight: '90vh',
            overflow: 'auto',
            position: 'relative',
            boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
          }}
        >
          <button
            onClick={onClose}
            style={{
              position: 'absolute',
              top: '15px',
              right: '15px',
              background: 'white',
              border: 'none',
              borderRadius: '50%',
              width: '40px',
              height: '40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
              zIndex: 1000
            }}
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