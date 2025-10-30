import React from "react"
import Header from "../../components/Common/Header/Header"
import HeroSection from "../../components/Customer/HeroSection/HeroSection"
import CategoryList from "../../components/Customer/categoriesItems/CategoryList"
import SpecialMealsList from "../../components/Customer/SpecialMeals/SpecialMealsList"
import "./HomePage.css"


export default function HomePage(){
        return(
                <div className="homePage-container">

                        <Header branch_id={1} restaurant_id={1}/>

                        <main className="main-content">

                                <section className="slider-container">
                                <h2 className="componant-table">القائمة</h2>
                                <HeroSection restaurant_id={1}></HeroSection>
                                </section>
                                
                                <section className="categories-slider">
                                <h2 className="componant-table1">التصنيفات</h2>
                                <CategoryList branch_id={1}></CategoryList>
                                </section>

                                <section className="featuredItems-container">
                                        <h2 className="componant-table2">الوجبات المميزة</h2>
                                        <SpecialMealsList branch_id={1}></SpecialMealsList>
                                </section>
                        </main>
                </div>
        )
}