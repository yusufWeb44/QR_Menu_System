import React from 'react';
import burgerImg from '../../assets/images/burger.png';
import falafelImg from '../../assets/images/falafel.png';
import farrugImg from '../../assets/images/farrug.png';
import lahmacunImg from '../../assets/images/lahmacun.png';
import mandyImg from '../../assets/images/mandy.png';
import sheeshImg from '../../assets/images/sheesh.png';
import cocaImg from '../../assets/images/coca.png';
import pepsiImg from '../../assets/images/pepsi.png';
import CategoryItem from '../../components/Customer/categoriesItems/categoryItem';
import ItemCard from '../../components/Customer/ItemCard/ItemCard';
import Header from '../../components/Common/Header/Header';
import SearchField from '../../components/Customer/SearchField/Search-field';
import './CategoriesPage.css';
export default function CategoriesPage(){
        return(
                <div className='container'>
                    
                    <Header></Header>

                   <section className='categories-slider'>
                      <CategoryItem name='tobez' icon={burgerImg} id={'1'}></CategoryItem>
                      <CategoryItem name='tobezz' icon={falafelImg} id={'2'}></CategoryItem>
                      <CategoryItem name='tobezz' icon={falafelImg} id={'2'}></CategoryItem>
                      <CategoryItem name='tobezzzz' icon={lahmacunImg} id={'4'}></CategoryItem>
                      <CategoryItem name='tobezzz' icon={farrugImg} id={'3'}></CategoryItem>
                      <CategoryItem name='tobezzzz' icon={lahmacunImg} id={'4'}></CategoryItem>
                    </section>

                    <section className='search-container'>
                        <h1 className='categories-search-name'>المنتج</h1>
                        <SearchField></SearchField>
                    </section>

                    <section className='Items-container'>
                        <ItemCard id={1} icon={mandyImg} name='mendy' discreption='mendy to 4 person' price={400} categoryId='1' cnt={5} discount={0} ></ItemCard>
                        <ItemCard id={2} icon={sheeshImg} name='sheeshImg' discreption='sheeshImg to 4 person' price={400} categoryId='2' cnt={5} discount={0}></ItemCard>
                        <ItemCard id={3} icon={cocaImg} name='cocaImg' discreption='cocaImg to 4 person' price={400} categoryId='3' cnt={5} discount={0}></ItemCard>
                        <ItemCard id={4} icon={pepsiImg} name='pepsiImg' discreption='pepsiImg to 4 person' price={400} categoryId='4' cnt={5} discount={0}></ItemCard>
                    </section>
                </div>
        )
}