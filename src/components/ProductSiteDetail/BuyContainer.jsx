"use client";

import { useState } from "react";
import Image from "next/image";
import NumberOfItemContainer from "./NumberOfItemContainer";
import CtaButton from "../GlobalComponents/CtaButton";
import useCart from "@/store/cart";

const BuyContainer = ({ product_id, product_name, product_price, colors, seletedColor, quantity, setQuantity }) => {
  const [showMessage, setShowMessage] = useState(false);
  const { setCart } = useCart();

  // Funnktion som tilføjer produkt til kurv
  const handleAddToCart = () => {
    setCart({ id: product_id, title: product_name, price: product_price, img: colors[seletedColor].image_color }, quantity);

    // Viser en besked i 3 sekunder når produktet er lagt i kurven
    setShowMessage(true);

    setTimeout(() => {
      setShowMessage(false);
    }, 3000);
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
            {product_name} {colors[seletedColor].name} {colors[seletedColor].number}
          </p>
          <p>På lager</p>
        </div>
      </div>

      <div>
        <NumberOfItemContainer product_price={product_price} setQuantity={setQuantity} quantity={quantity} inventory={colors[seletedColor].inventory} expected_inventory={colors[seletedColor].expected_inventory} />
        <CtaButton cta_button_text="Læg i kurv" onClick={handleAddToCart} />
      </div>
    </section>
  );
};

export default BuyContainer;
