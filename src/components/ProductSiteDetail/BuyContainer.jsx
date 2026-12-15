"use client";

import { useState } from "react";
import Image from "next/image";
import NumberOfItemContainer from "./NumberOfItemContainer";
import CtaButton from "../GlobalComponents/CtaButton";
import useCart from "@/store/cart";

const BuyContainer = ({ product_name, quantity, setQuantity, activeColor, product, colors }) => {
  const [showMessage, setShowMessage] = useState(false);
  const { setCart } = useCart();

  // Funnktion som tilføjer produkt til kurv
  const handleAddToCart = () => {
    setCart({ id: product.id, title: product.name, price: product.price, img: activeColor.image_full }, quantity);

    // Viser en besked i 3 sekunder når produktet er lagt i kurven
    setShowMessage(true);

    setTimeout(() => {
      setShowMessage(false);
    }, 3000);
  };

  return (
    <section className="bg-[var(--color-card-bg)] p-4 flex justify-between flex-wrap gap-x-30">
<div className="flex flex-col gap-[var(--spacing-sm)]">
      {showMessage && (
        <div className="fixed top-5 right-5 z-50 bg-white shadow-lg rounded-lg p-4">
          <p>✓ Produktet er lagt i kurven</p>
        </div>
      )}

      <div className="flex gap-4">
        <Image className="rounded-full w-[50px] h-[50px]" src={activeColor.image_color} width={50} height={50} alt={product_name} />

        <div>
          <p>
            {product.name} {activeColor.name} {activeColor.number}
          </p>
          <p>{activeColor.inventory === 0 && activeColor.expected_inventory > 0
      ? `Forventet på lager ${new Date(activeColor.expected_inventory_date).toLocaleDateString("da-DK", {day:"numeric", month: "long", year:"numeric"})}`
      : activeColor.inventory === 0
      ? "Udsolgt"
      : "På lager"}</p>
        </div>
      </div>

      <div className="flex flex-col gap-[var(--spacing-sm)]" >
        <NumberOfItemContainer product_price={product.price} setQuantity={setQuantity} quantity={quantity} inventory={activeColor.inventory} expected_inventory={activeColor.expected_inventory} />
        <CtaButton cta_button_text={activeColor.inventory === 0 && activeColor.expected_inventory > 0
      ? "Forudbestil"
      : activeColor.inventory === 0
      ? "Udsolgt"
      : "Læg i kurv"} onClick={handleAddToCart} disabled={activeColor.inventory === 0} />
      </div>
      </div>
    </section>
  );
};

export default BuyContainer;
