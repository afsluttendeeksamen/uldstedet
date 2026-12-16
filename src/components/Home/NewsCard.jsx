"use client";

import { Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import ProductCard from "../GlobalComponents/ProductCard";
import { IoIosArrowBack } from "react-icons/io";
import { IoIosArrowForward } from "react-icons/io";



const NewsCard = ({ products, colors }) => {
  return (
    <div className="px-[2rem]">
      <h1 className="text-center mb-[var(--spacing-md)]">Nyheder</h1>

      <div className="relative px-15">
        <Swiper
          modules={[Navigation, Pagination]}
          spaceBetween={20}
          slidesPerView={1}
          navigation={{
      prevEl: ".custom-prev",
      nextEl: ".custom-next",
    }}
          pagination={{
  el: ".custom-pagination",
  clickable: true,
}}
          loop={true}
          breakpoints={{
            0: {
              slidesPerView: 1,
            },
            768: {
              slidesPerView: 2,
            },
            1024: {
              slidesPerView: 3,
            },
            1280: {
              slidesPerView: 4,
            },
          }}
          
        >
          {products.map((product) => {
            // Find farven med det laveste nummer
            const lowestColor = colors
              .filter((color) => color.yarn_id === product.id)
              .sort((a, b) => Number(a.number) - Number(b.number))[0];

            return (
              <SwiperSlide key={product.id}>
                <ProductCard
                  id={product.id}
                  title={product.name}
                  price={product.price}
                  product_image={lowestColor?.image_full}
                />
              </SwiperSlide>
            );
          })};
        </Swiper>
         <button className="custom-prev absolute left-0 top-1/2 -translate-y-1/2 text-6xl hover:scale-120 transition-transform duration-200"> <IoIosArrowBack /></button>
         <button className="custom-next absolute right-0 top-1/2 -translate-y-1/2 text-6xl hover:scale-120 transition-transform duration-200"><IoIosArrowForward /></button>
         <div className="custom-pagination !static flex justify-center mt-6" />

      </div>
    </div>
  );
};

export default NewsCard;
