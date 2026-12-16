
import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";

import LeftNavigation from "./LeftNavigation";
import RightNavigation from "./RightNavigation";

import styles from "./Carousel.module.css";

const Carousel = ({ data = [], renderComponent }) => {
  const [swiper, setSwiper] = useState(null);
  const [position, setPosition] = useState({
    isBeginning: true,
    isEnd: false,
  });

  const updatePosition = (instance) => {
    setPosition({
      isBeginning: instance.isBeginning,
      isEnd: instance.isEnd,
    });
  };

  return (
    <div className={styles.carouselContainer}>
      <LeftNavigation
        onClick={() => swiper?.slidePrev()}
        disabled={!swiper || position.isBeginning}
      />

      <Swiper
        onSwiper={(instance) => {
          setSwiper(instance);
          updatePosition(instance);
        }}
        onSlideChange={updatePosition}
        onResize={updatePosition}
        slidesPerView={7}
        spaceBetween={20}
        breakpoints={{
          320: { slidesPerView: 2 },
          480: { slidesPerView: 3 },
          768: { slidesPerView: 4 },
          1024: { slidesPerView: 5 },
          1280: { slidesPerView: 7 },
        }}
      >
        {data.map((item, index) => (
          <SwiperSlide key={item.id || index}>
            {renderComponent(item)}
          </SwiperSlide>
        ))}
      </Swiper>

      <RightNavigation
        onClick={() => swiper?.slideNext()}
        disabled={!swiper || position.isEnd}
      />
    </div>
  );
};

export default Carousel;
