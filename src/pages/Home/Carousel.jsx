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
    { img: "https://i.ibb.co/6cJqM6yg/17.jpg", title: "hujdshbvkjxcnbd" },
    { img: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04", title: "দ্বিতীয় ছবি" },
    { img: "https://images.unsplash.com/photo-1565958011703-44f9829ba187", title: "তৃতীয় ছবি" },
  ];

    return (
     <Slider {...settings}>
      {slides.map((slide, index) => (
        <div key={index}>
          <img src={slide.img} alt={slide.title} style={{ width: "100%", height:'550px' }} />
          <h3 style={{ textAlign: "center" }}>{slide.title}</h3>
        </div>
      ))}
    </Slider>


    );
};

export default Carousel;