"use client";
import ProductImage from "./ProductImage";
import ProductColorsContainer from "./ProductColorsContainer";
import ProductInformationContainer from "./ProductInformationContainer";
import ByeContainer from "./BuyContainer";
import { useState } from "react";

const ProductContainer = ({ product, colors }) => {
  const [seletedColor, setSeletedColor] = useState(1);
  const [quantity, setQuantity] = useState(1);

  return (
    <section className="p-[2rem] grid grid-cols-1 lg:grid-cols-2 gap-20">
      <div className="">
        <ProductImage colors={colors} seletedColor={seletedColor} />
      </div>
      <div>
        <h1>{product.name}</h1>
        <h4>{product.material}</h4>
        <ProductInformationContainer gauge={product.gauge} recommended_needles={product.recommended_needles} length={product.length} washing_instructions={product.washing_instructions} />
        <ProductColorsContainer setSeletedColor={setSeletedColor} setQuantity={setQuantity} colors={colors} />
        <ByeContainer seletedColor={seletedColor} colors={colors} product_id={product.id} product_name={product.name} product_price={product.price} quantity={quantity} setQuantity={setQuantity} />
        <h4>Beskrivelse</h4>
        <div className="bg-black/30 w-full h-[1px]"></div>
        <p>{product.description}</p>
      </div>
    </section>
  );
};

export default ProductContainer;
