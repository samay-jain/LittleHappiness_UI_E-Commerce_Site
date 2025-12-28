import React from 'react'
import "./CustomerLandingPage.css"
import ImageCard from '../Cards/ImageCard'


import { NavLink, Outlet, useNavigate } from "react-router-dom";


//Normal Card Images
import image1 from "../../images/landingPageCardImages/image1.png"
import image2 from "../../images/landingPageCardImages/image2.png"
import image3 from "../../images/landingPageCardImages/image3.png"
import image4 from "../../images/landingPageCardImages/image4.png"

//Fashion Files Images
import fashionImage1 from "../../images/landingPageFashionFilesCard/image11.png"
import fashionImage2 from "../../images/landingPageFashionFilesCard/image12.png"
import fashionImage3 from "../../images/landingPageFashionFilesCard/image13.png"
import fashionImage4 from "../../images/landingPageFashionFilesCard/image14.png"

import fashionImage5 from "../../images/landingPageFashionFilesCard/image6.png"
import fashionImage6 from "../../images/landingPageFashionFilesCard/image7.png"
import fashionImage7 from "../../images/landingPageFashionFilesCard/image8.png"
import fashionImage8 from "../../images/landingPageFashionFilesCard/image10.png"

import fashionImage9 from "../../images/landingPageFashionFilesCard/mp1.png"
import fashionImage10 from "../../images/landingPageFashionFilesCard/mp2.png"
import fashionImage11 from "../../images/landingPageFashionFilesCard/mp3.png"
import fashionImage12 from "../../images/landingPageFashionFilesCard/mp4.png"

//Girls' Wardrobe
import gwImage1 from "../../images/landingPageGirlsWardrobe/g1.png"
import gwImage2 from "../../images/landingPageGirlsWardrobe/g2.png"
import gwImage3 from "../../images/landingPageGirlsWardrobe/g3.png"
import gwImage4 from "../../images/landingPageGirlsWardrobe/g4.png"
import gwImage5 from "../../images/landingPageGirlsWardrobe/g5.png"
import gwImage6 from "../../images/landingPageGirlsWardrobe/g6.png"
import gwImage7 from "../../images/landingPageGirlsWardrobe/g7.png"
import gwImage8 from "../../images/landingPageGirlsWardrobe/g8.png"
import gwImage9 from "../../images/landingPageGirlsWardrobe/g9.png"
import gwImage10 from "../../images/landingPageGirlsWardrobe/g10.png"
import gwImage11 from "../../images/landingPageGirlsWardrobe/g11.png"
import gwImage12 from "../../images/landingPageGirlsWardrobe/g12.png"


//Offers
import offerImg1 from "../../images/landingPageOffers/addImg.png"
import offerImg2 from "../../images/landingPageOffers/offerImage.png"

//TrendSetter
import trendImage1 from "../../images/landingPageTrendsetter/ts1.png"
import trendImage2 from "../../images/landingPageTrendsetter/ts2.png"
import trendImage3 from "../../images/landingPageTrendsetter/ts3.png"
import trendImage4 from "../../images/landingPageTrendsetter/ts4.png"
import trendImage5 from "../../images/landingPageTrendsetter/ts5.png"
import trendImage6 from "../../images/landingPageTrendsetter/ts6.png"

import trendImage7 from "../../images/landingPageShopByAge/ageImage1.png"
import trendImage8 from "../../images/landingPageShopByAge/ageImage2.png"
import trendImage9 from "../../images/landingPageShopByAge/ageImage3.png"
import trendImage10 from "../../images/landingPageShopByAge/ageImage4.png"
import trendImage11 from "../../images/landingPageShopByAge/ageImage5.png"
import trendImage12 from "../../images/landingPageShopByAge/ageImage6.png"

import FashionFilesCard from '../Cards/FashionFilesCard'
import WardrobeCard from '../Cards/WardrobeCard'
import TrendSetterCard from '../Cards/TrendSetterCard'
import ExploreCard from '../Cards/ExploreCard'

//Explore More
import exploreImg1 from "../../images/landingPageExplore/em1.png"
import exploreImg2 from "../../images/landingPageExplore/em2.png"
import exploreImg3 from "../../images/landingPageExplore/em3.png"
import Footer from '../common/Footer';
import Route from '../utils/Routes';

export default function CustomerLandingPage() {
    const navigate = useNavigate();
    const redirectToProductsPage = () => {
        navigate(Route.PRODUCTS_PAGE);
    }

  return (
    <>
    <div className='customerLandingPageParentContainer'>
        <Outlet/>
        <div className='customerLandingPageParentRow'>
            <div className='customerLandingPageColumn'>
                <NavLink to={Route.PRODUCTS_PAGE}>

                <ImageCard cardImage={image1} onClick={redirectToProductsPage}/>

                <ImageCard cardImage={image4} onClick={redirectToProductsPage}/> 

                <WardrobeCard name={"Girls"} wrImage1={gwImage1} wrImage2={gwImage2} wrImage3={gwImage3} wrImage4={gwImage4} wrImage5={gwImage5} wrImage6={gwImage6} wrImage7={gwImage7} wrImage8={gwImage8} wrImage9={gwImage9} wrImage10={gwImage10} wrImage11={gwImage11} wrImage12={gwImage12}/>

                <ImageCard cardImage={offerImg2}/>

                <ExploreCard title={"Explore More"} img1={exploreImg1} img2={exploreImg2} img3={exploreImg3}/>

                <WardrobeCard name={"Unisex"} wrImage1={gwImage1} wrImage2={gwImage2} wrImage3={gwImage3} wrImage4={gwImage4} wrImage5={gwImage5} wrImage6={gwImage6} wrImage7={gwImage7} wrImage8={gwImage8} wrImage9={gwImage9} wrImage10={gwImage10} wrImage11={gwImage11} wrImage12={gwImage12}/>

                </NavLink>
            </div>
            <div className='customerLandingPageColumn'>
                <NavLink to={Route.PRODUCTS_PAGE}>

                <ImageCard cardImage={image2}/>
                <ImageCard cardImage={image3}/>
                
                <TrendSetterCard title={"Tiny Trendsetter' Picks"} trendImg1={trendImage1} trendImg2={trendImage2} trendImg3={trendImage3} trendImg4={trendImage4} trendImg5={trendImage5} trendImg6={trendImage6}/>

                <FashionFilesCard title={"The Multipack Store"} img1={fashionImage9} img2={fashionImage10} img3={fashionImage11} img4={fashionImage12}/>
                
                <TrendSetterCard title={"Shop by Age"} trendImg1={trendImage7} trendImg2={trendImage8} trendImg3={trendImage9} trendImg4={trendImage10} trendImg5={trendImage11} trendImg6={trendImage12}/>

                </NavLink>
            </div>
            <div className='customerLandingPageColumn'>

                <NavLink to={Route.PRODUCTS_PAGE}>
                <FashionFilesCard title={"The Fashion Files"} img1={fashionImage1} img2={fashionImage2} img3={fashionImage3} img4={fashionImage4}/>

                <WardrobeCard name={"Boys"} wrImage1={gwImage1} wrImage2={gwImage2} wrImage3={gwImage3} wrImage4={gwImage4} wrImage5={gwImage5} wrImage6={gwImage6} wrImage7={gwImage7} wrImage8={gwImage8} wrImage9={gwImage9} wrImage10={gwImage10} wrImage11={gwImage11} wrImage12={gwImage12}/>

                <ImageCard cardImage={offerImg1}/>

                <FashionFilesCard title={"Shop by Occasion"} img1={fashionImage5} img2={fashionImage6} img3={fashionImage7} img4={fashionImage8}/>
                </NavLink>
            </div>
        </div>
    </div>
    <Footer/>
    </>
  )
}
