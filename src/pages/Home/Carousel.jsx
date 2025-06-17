import React from 'react';
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/autoplay";
import { Autoplay } from "swiper/modules";

const slides = [
  {
    id: 1,
    image: "https://i.ibb.co/mFSZthmD/farmer-cowshed-looking-after-cows.jpg",
    title: '📦 Stay with Smart Tracking.',
  },
  {
    id: 2,
    image: 'https://i.ibb.co/n86KvZ81/large-set-isolated-vegetables-white-background.jpg',
    title: '🌱 Say No to Food Waste.',
  },
  {
    id: 3,
    image: 'https://i.ibb.co/TDV2c71t/top-view-assorted-beer-snacks-as-fried-dushbara-grilled-chicken-cheese-boiled-chickpeas-potato-chips.jpg',
    title: '🍏 Freshness at a Glance.',
  }
];

function Carousel() {
  return (
    <div className="w-full h-[550px]">
      <Swiper
        modules={[Autoplay]}
        autoplay={{ delay: 5000 }}
        loop={true}
        className="h-full"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div
              className="w-full h-full bg-cover bg-center flex items-center justify-start px-[100px] text-white"
              style={{
                backgroundImage: `url(${slide.image})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat"
              }}
            >
              <div className="flex flex-col justify-center text-center items-center bg-opacity-50 gap-3 rounded-lg">
                <h2 className="text-4xl font-bold text-center text-amber-200">
                  {slide.title}
                </h2>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

export default Carousel;
