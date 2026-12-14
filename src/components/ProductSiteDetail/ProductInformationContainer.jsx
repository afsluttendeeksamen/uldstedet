import ProductInformationCard from "./ProductInformationCard";

const ProductInformationContainer = ({ product }) => {
  return (
    <section className="flex flex-wrap gap-x-10 gap-y-5 ">
      <div className="flex gap-x-10">
        <ProductInformationCard product_information_icon="/assets/icons/Strikkefasthed.svg" product_information_alt={`Strikkefastheden er ${product.gauge}`} product_information={product.gauge} />
        <ProductInformationCard product_information_icon="/assets/icons/Anbefaldede_Pinde.svg" product_information_alt={`De anbefalede pinde er ${product.recommended_needles}`} product_information={product.recommended_needles} />
      </div>
      <div className="flex gap-x-14">
        <ProductInformationCard product_information_icon="/assets/icons/Løbelængde.svg" product_information_alt={`Løbelængden er ${product.length}`} product_information={product.length} />
        <ProductInformationCard product_information_icon="/assets/icons/Vask.svg" product_information_alt={`Vask instruktioner: ${product.washing_instructions}`} product_information={product.washing_instructions} />
      </div>
    </section>
  );
};

export default ProductInformationContainer;
