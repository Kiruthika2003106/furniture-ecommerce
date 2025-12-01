import React from "react";
import Slider from "react-slick";
import img1 from "../Image/slick1.png";
import img2 from "../Image/slick2.png";
import img3 from "../Image/slick3.png";
import img4 from "../Image/slick4.png";
import img5 from "../Image/slick5.png";

function Slick() {
  const settings = {
    dots: false,
    infinite: true,
    speed: 600,
    slidesToShow: 5,      // Show 5 images at once
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 1500,  // Auto slide speed
    pauseOnHover: false
  };

  return (
    <div  className="slicker" style={{ width: "70%", margin: "auto" }}>
      <Slider {...settings}>
        <div><img src={img1} alt="slide1"   /></div>
        <div><img src={img2} alt="slide2"   /></div>
        <div><img src={img3} alt="slide3"   /></div>
        <div><img src={img4} alt="slide4"   /></div>
        <div><img src={img5} alt="slide5"   /></div>
        <div><img src={img1} alt="slide1"   /></div>
        <div><img src={img2} alt="slide2"   /></div>
        <div><img src={img3} alt="slide3"   /></div>
        <div><img src={img4} alt="slide4"   /></div>
        <div><img src={img5} alt="slide5"   /></div>
      </Slider>
    </div>
  );
}

export default Slick;
