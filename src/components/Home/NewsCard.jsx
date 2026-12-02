"use client";

import { Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import ProductCard from "../GlobalComponents/ProductCard";

const NewsCard = ({ products }) => {
  return (
    <div className="w-full">
      <h1 className="text-[length:var(--step-h1)] text-center mb-[var(--spacing-md)]">
        Nyheder
      </h1>

      <Swiper
        modules={[Navigation, Pagination]}
        spaceBetween={30}
        slidesPerView={3}
        navigation={true}
        pagination={{ clickable: true }}
        loop={true}
        className="w-full"
      >
        {products.map((product) => (
          <SwiperSlide key={product.id}>
            <ProductCard
              id={product.id}
              title={product.name}
              price={product.price}
              product_image={product.image_url}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default NewsCard;