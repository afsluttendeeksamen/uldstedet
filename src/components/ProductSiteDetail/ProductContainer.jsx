"use client";
import ProductImage from "./ProductImage";
import ProductColorsContainer from "./ProductColorsContainer";
import ProductInformationContainer from "./ProductInformationContainer";
import ByeContainer from "./BuyContainer";
import { useState } from "react";

const ProductContainer = ({ product, colors }) => {
  const [seletedColor, setSeletedColor] = useState(Math.min(...colors.map((color) => color.number)));
  const [quantity, setQuantity] = useState(1);

  const activeColor = colors.find((color) => color.number === seletedColor);
  console.log(seletedColor);

  return (
    <section className="p-[2rem] grid grid-cols-1 lg:grid-cols-2 gap-20">
      <div className="">
        <ProductImage activeColor={activeColor} />
      </div>
      <div className="flex flex-col gap-[var(--spacing-sm)]">
        <h1>{product.name}</h1>
        <h4>{product.material}</h4>
        <ProductInformationContainer product={product} />
        <ProductColorsContainer setSeletedColor={setSeletedColor} setQuantity={setQuantity} colors={colors} />
        <ByeContainer activeColor={activeColor} product={product} quantity={quantity} setQuantity={setQuantity} colors={colors} />
        <h4>Beskrivelse</h4>
        <div className="bg-black/30 w-full h-[1px]"></div>
        <p>{product.description}</p>
      </div>
    </section>
  );
};

export default ProductContainer;
