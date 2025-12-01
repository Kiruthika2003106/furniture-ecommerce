import React from "react"
import Slider from "./Slider/Slider";
import Section1 from "./Section1/Section1";
import ProductList from "./ProductList/ProductList";
import Footer from "./Footer/Footer";
import LatestNews from "./LatestNews/LatestNews";

function Home() {
  return (
    <div>
      <Slider></Slider>
      <Section1></Section1>
      <ProductList></ProductList>
      
      <LatestNews></LatestNews>
      <Footer></Footer>
    </div>
  )
}


export default Home
