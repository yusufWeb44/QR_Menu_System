import { useState } from 'react';
import burgerImg from '../../../assets/images/burger.png';
import pizzaImg from '../../../assets/images/pizza.png';
import sliderImg1 from '../../../assets/images/slider1.jpg';
import sliderImg2 from '../../../assets/images/slider2.jpg';
import sliderImg3 from '../../../assets/images/slider3.jpg';
import falafelImg from '../../../assets/images/falafel.png';
import farrugImg from '../../../assets/images/farrug.png';
import lahmacunImg from '../../../assets/images/lahmacun.png';
import CategoryItem from '../categoriesItems/CategoryItem';
import SpecialMeals from '../SpecialMeals/SpecialMeals';
import './HomeMenu.css'
import { Link } from 'react-router-dom';
import Header from '../../Common/Header/Header';


const Home = () => {
  const [activeSlide] = useState(0);

  const categories = [
    { id: 'shawarma', name: 'شاورما', icon:  falafelImg},
    { id: 'burger', name: 'برغر', icon: farrugImg},
    { id: 'pizza', name: 'بيتزا', icon: lahmacunImg },
    { id: 'drinks', name: 'المشروبات', icon: burgerImg }
  ];

  const sliderImages = [sliderImg1, sliderImg2, sliderImg3];

  const specialMeals = [
    {
      id: 1,
      name: 'بيتزا مارغريتا',
      pic: pizzaImg,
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
      <section className='header-section'>
          <div className='header-container'>
            <Header/>
          </div>
      </section>
      <section className="menu-title-section">
        <h1 className="menu-title">: القائمة</h1>
      </section>

      <section className="featured-slider-section">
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
      </section>

      <section className="categories-section">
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
      </section>

      <section className='SpecialMeals-section'>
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
      </section>
    </>
  );
};

export default Home;