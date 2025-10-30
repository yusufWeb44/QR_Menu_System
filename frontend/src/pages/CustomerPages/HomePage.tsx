import React from "react"
import Header from "../../components/Common/Header/Header"
import ItemCard from "../../components/Customer/ItemCard/ItemCard"
import HeroSection from "../../components/Customer/HeroSection/HeroSection"
import CategoryItem from "../../components/Customer/categoriesItems/CategoryItem"
import "./HomePage.css"


export default function HomePage(){
        return(
                <div className="homePage-container">

                        <Header branch_id={1} restaurant_id={1}/>

                        <main className="main-content">

                                <h2 className="componant-table">القائمة</h2>
                                <HeroSection restaurant_id={1}></HeroSection>

                                <h2 className="componant-table">التصنيفات</h2>
                                <CategoryItem></CategoryItem>
                        </main>
                </div>
        )
}