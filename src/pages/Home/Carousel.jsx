import React from 'react';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Carousel = () => {
    const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1
  };
 const slides = [
    { img: "https://i.ibb.co/PvSMvWDg/Chat-GPT-Image-Jun-16-2025-04-44-01-PM.png", title: "📦 Stay  with Smart Tracking" },
    { img: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04", title: "🌱 Say No to Food Waste" },
    { img: "https://i.ibb.co/k23R8dVF/Kitchen-Refrigerator-Organizer-Containers-Stackable-Food-Storage-Container-With-Lid-Handle-Fresh-Con.webp", title: "🍏 Freshness at a Glance" },
  ];

    return (
     <Slider {...settings}>
      {slides.map((slide, index) => (
        <div key={index}style={{ position: "relative" }}>
          <img src={slide.img} alt={slide.title} style={{ width: "100%", height:'550px' }} />
          <h3 style={{position: "absolute", bottom: "20px",backgroundColor:'#FFFFFF',color: "#00FF00",fontSize:'25px' ,textAlign: "center",}}>{slide.title}</h3>
        </div>
      ))}
    </Slider>


    );
};

export default Carousel;