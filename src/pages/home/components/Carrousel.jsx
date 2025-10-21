import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import dataCarousel from "../../../utils/datacarrousel";

function Carousel() {
  return (
    <div className="mt-10">
      <Swiper
        modules={[Autoplay, Pagination, Navigation]}
        spaceBetween={30}
        loop={true}
        autoplay={{ delay: 3000 }}
        pagination={{ clickable: true }}
        navigation={true}
        className="rounded-lg"
      >
        {dataCarousel.map(({ id, image, alt }) => (
          <SwiperSlide key={id}>
            <img
              src={image}
              alt={alt}
              className="w-full max-h-[500px] object-cover"
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

export default Carousel;
