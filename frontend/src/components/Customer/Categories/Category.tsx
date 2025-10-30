import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import './Category.css';
import CategoryItem from '../categoriesItems/categoryItem';
import burgerImg from '../../../assets/images/burger.png';
import falafelImg from '../../../assets/images/falafel.png';
import farrugImg from '../../../assets/images/farrug.png';
import lahmacunImg from '../../../assets/images/lahmacun.png';
import mandyImg from '../../../assets/images/mandy.png';
import sheeshImg from '../../../assets/images/sheesh.png';
import cocaImg from '../../../assets/images/coca.png';
import pepsiImg from '../../../assets/images/pepsi.png';
import pizzaImg from '../../../assets/images/pizza.png';
import ItemCard from '../ItemCard/ItemCard';
import MealModal from '../MealModal/MealModal';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass} from '@fortawesome/free-solid-svg-icons';
import Header from '../../Common/Header/Header';

/**
 * Category Component - صفحة التصنيف
 * تعرض قائمة الوجبات حسب الفئة المختارة
 */
const Category = () => {
  const { categoryId } = useParams();
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedMeal, setSelectedMeal] = useState(null);

  // Categories tabs data
  const categoryTabs = [
    { id: 'shawarma', name: 'شاورما', icon: burgerImg },
    { id: 'pizza', name: 'بيتزا', icon: burgerImg },
    { id: 'burger', name: 'برغر', icon: burgerImg },
    { id: 'drinks', name: 'مشروبات', icon: burgerImg },
  ];

  // Meals data - 16 وجبة كاملة
  const meals = [
    // شاورما
    {
      id: 1,
      name: 'شاورما دجاج',
      price: 125 ,
      image: farrugImg,
      category: 'shawarma',
      description: 'ساندويتش شاورما دجاج طازجة مع الخضار والصوص الخاص، يقدم في خبز طازج مع مخلل وثوم',
      discount: 0
    },
    {
      id: 2,
      name: 'شاورما أكسترا',
      price: 125,
      image: sheeshImg,
      category: 'shawarma',
      description: 'شاورما دجاج حجم كبير مع كمية إضافية من الدجاج والخضار الطازجة مع البطاطس',
      discount: 10
    },
    {
      id: 3,
      name: 'وجبة شاورما عربي',
      price: 125,
      image: mandyImg,
      category: 'shawarma',
      description: 'وجبة شاورما كاملة مع أرز بسمتي، سلطة طازجة، مخلل، وصلصات متنوعة',
      discount: 15
    },
    {
      id: 4,
      name: 'شاورما لحم',
      price: 125,
      image: falafelImg,
      category: 'shawarma',
      description: 'شاورما لحم بقري طازجة مع البهارات الخاصة والخضار والصوص اللذيذ',
      discount: 0
    },

    // بيتزا
    {
      id: 5,
      name: 'بيتزا مارغريتا',
      price: 125,
      image: pizzaImg,
      category: 'pizza',
      description: 'بيتزا إيطالية كلاسيكية مع صلصة الطماطم وجبن موزاريلا طازجة والريحان',
      discount: 10
    },
    {
      id: 6,
      name: 'بيتزا بيبروني',
      price: 175,
      image: pizzaImg,
      category: 'pizza',
      description: 'بيتزا بيبروني الإيطالية الحارة مع جبن موزاريلا وصلصة طماطم غنية',
      discount: 0
    },
    {
      id: 7,
      name: 'بيتزا خضار',
      price: 14,
      image: pizzaImg,
      category: 'pizza',
      description: 'بيتزا صحية بالفلفل الملون والزيتون والفطر والبصل مع جبن خفيف',
      discount: 0
    },
    {
      id: 8,
      name: 'بيتزا مشكلة',
      price: 190,
      image: pizzaImg,
      category: 'pizza',
      description: 'بيتزا شاملة باللحم والدجاج والخضار المتنوعة مع جبن ثلاثي',
      discount: 0
    },

    // برغر
    {
      id: 9,
      name: 'هامبرغر كلاسيك',
      price: 125,
      image: lahmacunImg,
      category: 'burger',
      description: 'برغر لحم بقري طازج 150 جرام مع الخس والطماطم والبصل وصوص خاص',
      discount: 0
    },
    {
      id: 10,
      name: 'تشيز برغر',
      price: 125,
      image: burgerImg,
      category: 'burger',
      description: 'برغر لحم مع شريحة جبن شيدر ذائبة، خس، طماطم، ومخلل',
      discount: 0
    },
    {
      id: 11,
      name: 'باربيكيو برغر',
      price: 125,
      image: burgerImg,
      category: 'burger',
      description: 'برغر لحم مشوي مع صوص الباربيكيو الخاص، بصل مقرمش، وجبن',
      discount: 10
    },
    {
      id: 12,
      name: 'دبل برغر',
      price: 125,
      image: burgerImg,
      category: 'burger',
      description: 'برغر مزدوج بقطعتين لحم 150 جرام لكل قطعة مع جبن مزدوج وخضار',
      discount: 15
    },

    // مشروبات
    {
      id: 13,
      name: 'عصير برتقال طازج',
      price: 125,
      image: cocaImg,
      category: 'drinks',
      description: 'عصير برتقال طبيعي 100% معصور طازج بدون سكر أو مواد حافظة',
      discount: 0
    },
    {
      id: 14,
      name: 'كوكاكولا',
      price: 15,
      image: cocaImg,
      category: 'drinks',
      description: 'مشروب غازي كوكاكولا بارد 330 مل',
      discount: 0
    },
    {
      id: 15,
      name: 'عصير موز بالحليب',
      price: 125,
      image: pepsiImg,
      category: 'drinks',
      description: 'ميلك شيك موز طازج مع الحليب الطبيعي والعسل',
      discount: 0
    },
    {
      id: 16,
      name: 'ماء معدني',
      price: 125 ,
      image: pepsiImg,
      category: 'drinks',
      description: 'ماء معدني طبيعي بارد 500 مل',
      discount: 0
    },
  ];

  // Filter meals by category and search query
  const filteredMeals = meals.filter(meal => 
    meal.category === categoryId && 
    meal.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Handle search
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Search query:', searchQuery);
  };

  // Get category name
  const getCategoryName = () => {
    const category = categoryTabs.find(cat => cat.id === categoryId);
    return category ? category.name : 'القائمة';
  };

  const handleOpenMeal = (meal: Meal) => {
    setSelectedMeal(meal);
    setIsModalOpen(true);
  };

  // إغلاق المودال
  const handleCloseMeal = () => {
    setIsModalOpen(false);
    setSelectedMeal(null);
  };

  return (
    <>
      <section className='header-section'>
        <div className='header-container'>
          <Header/>
        </div>
      </section>
      <section className="categories-scroll-section">
        <div className="categories-scroll">
          <div className="scroll-wrapper">
            {categoryTabs.map((category) => (
              <Link
                key={category.id}
                to={`/category/${category.id}`}
                className={`category-tab ${categoryId === category.id ? 'active' : ''}`}
              >
                <CategoryItem 
                  name={category.name}
                  icon={category.icon} 
                  id={category.id}                
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="category-title-section">
        <h1 className="category-title">{getCategoryName()}</h1>
      </section>

      <section className="search-section">
        <div className="search-container">
          <form className="search-form" role="search" onSubmit={handleSearch}>
            <FontAwesomeIcon icon={faMagnifyingGlass} className='search-icon'/>
            <input 
              type="search"
              id="meal-search"
              className="search-input"
              placeholder="ابحث عن وجبتك المفضلة"
              name="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </form>
        </div>
      </section>

      <section className="meals-section">
        <div className="meals-list">
          {filteredMeals.length > 0 ? (
            filteredMeals.map((meal) => (
              <div key={meal.id} className="meal-card-wrapper">
                <ItemCard 
                  id={meal.id}
                  name={meal.name}
                  icon={meal.image}
                  discreption={meal.description}
                  price={meal.price}
                  categoryId={categoryId || ''}
                  cnt={1}
                  discount={meal.discount}
                  onCartClick={() => handleOpenMeal(meal)}
                />
              </div>
            ))
          ) : (
            <div className="no-results">
              <p>لا توجد وجبات في هذا التصنيف</p>
            </div>
          )}
        </div>
      </section>

      <MealModal 
        isOpen={isModalOpen}
        onClose={handleCloseMeal}
        meal={selectedMeal}
      />
    </>
  );
};

export default Category;