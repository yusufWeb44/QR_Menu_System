import { useState } from 'react';
import burgerImg from '../../../assets/images/burger.png';
import sliderImg from '../../../assets/images/slider.png';
import CategoryItem from '../categoriesİtems/categoryItem';
import SpecialMeals from '../SpecialMeals/SpecialMeals';
import { Link } from 'react-router-dom';


const Home = () => {
  const [activeSlide] = useState(0);

  const categories = [
    { id: 'shawarma', name: 'شاورما', icon: burgerImg },
    { id: 'burger', name: 'برغر', icon: burgerImg },
    { id: 'pizza', name: 'بيتزا', icon: burgerImg },
    { id: 'drinks', name: 'المشروبات', icon: burgerImg }
  ];

  const sliderImages = [sliderImg, sliderImg, sliderImg];

  const specialMeals = [
    {
      id: 1,
      name: 'بيتزا مارغريتا',
      pic: burgerImg,
      about: 'بيتزا إيطالية أصلية مع جبنة موزاريلا طازجة',
      cnt: 1,
      price: 250 ,
      categoryId: 'pizza',
      discount:10
    },
    {
      id: 2,
      name: 'برغر كلاسيك',
      pic: burgerImg,
      about: 'برغر لحم بقري مع خضار طازجة وصوص خاص',
      cnt: 1,
      price: 300,
      categoryId: 'burger',
      discount:5
    },
  ];

  return (
    <>
      <div className="menu-title-section">
        <h1 className="menu-title">: القائمة</h1>
      </div>

      <div className="featured-slider-section">
        <div className="slider-container">
          <div className="slider-wrapper">
            <div className="slider-track">
              {sliderImages.map((image, index) => (
                <div key={index} className="slider-item">
                  <img 
                    src={image} 
                    className="slider-image"
                    alt={`Slide ${index + 1}`}
                  />
                </div>
              ))}
            </div>
          </div>
          <div className="slider-indicators">
            {sliderImages.map((_, index) => (
              <span
                key={index}
                className={`indicator ${activeSlide === index ? 'active' : ''}`}
              ></span>
            ))}
          </div>
        </div>
      </div>

      <div className="categories-section">
        <h2 className="section-title">: التصنيفات</h2>
        <div className="categories-grid">
          {categories.map((category) => (
            <Link 
              to={`/category/${category.id}`}
              key={category.id}
              className="category-link"
            >
              <CategoryItem
                id=''
                name={category.name}
                icon={category.icon}
              />
            </Link>
          ))}
        </div>
      </div>

      <div className='SpecialMeals-section'>
        <h2 className="section-title">: الوجبات المميزة</h2>
        <div className='SpecialMeals-container'>
          {specialMeals.map((meal) => (

              <SpecialMeals
                id={meal.id}
                name={meal.name}
                pic={meal.pic}
                about={meal.about}
                cnt={meal.cnt}
                price={meal.price}
                discount={meal.discount}
              />
          ))}
        </div>
      </div>
    </>
  );
};

export default Home;