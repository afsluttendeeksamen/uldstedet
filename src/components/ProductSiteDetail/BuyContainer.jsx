"use client";

import { useState } from "react";
import Image from "next/image";
import NumberOfItemContainer from "./NumberOfItemContainer";
import CtaButton from "../GlobalComponents/CtaButton";
import useCart from "@/store/cart";

const BuyContainer = ({ product_id, product_name, product_price, product_image, colors, seletedColor }) => {
  const [quantity, setQuantity] = useState(0);
  const [showMessage, setShowMessage] = useState(false);

  const { setCart } = useCart();

  const handleAddToCart = () => {
    setCart(
      {
        id: product_id,
        title: product_name,
        price: product_price,
        img: product_image,
      },
      quantity
    );

    setShowMessage(true);

    setTimeout(() => {
      setShowMessage(false);
    }, 3000);

    console.log("Kurvens indhold:", useCart.getState().cart);
    console.log("Produktbillede:", product_image);
  };

  return (
    <section className="bg-[var(--color-card-bg)] p-4 flex justify-between flex-wrap gap-x-30">
      {showMessage && (
        <div className="fixed top-5 right-5 z-50 bg-white shadow-lg rounded-lg p-4">
          <p>✓ Produktet er lagt i kurven</p>
        </div>
      )}

      <div className="flex gap-4">
        <Image className="rounded-full w-[50px] h-[50px]" src={colors[seletedColor].image_color} width={50} height={50} alt={product_name} />

        <div>
          <p>
            {product_name}{" "}
            <span>
              {colors[seletedColor].name} <span>{colors[seletedColor].number}</span>
            </span>
          </p>
          <p></p>
          <p>På lager</p>
        </div>
      </div>

      <div>
        <NumberOfItemContainer product_price={product_price} onQuantityChange={setQuantity} />

        <CtaButton cta_button_text="Læg i kurv" onClick={handleAddToCart} />
      </div>
    </section>
  );
};

export default BuyContainer;
