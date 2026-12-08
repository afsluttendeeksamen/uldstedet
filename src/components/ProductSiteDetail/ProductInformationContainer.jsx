import ProductInformationCard from "./ProductInformationCard";

const ProductInformationContainer = ({ gauge, recommended_needles, washing_instructions, length }) => {
  return (
    <section className="flex flex-wrap gap-x-10 gap-y-5 ">
      <div className="flex gap-x-10">
        <ProductInformationCard product_information_icon="/assets/icons/Strikkefasthed.svg" product_information_alt={`Strikkefastheden er ${gauge}`} product_information={gauge} />
        <ProductInformationCard product_information_icon="/assets/icons/Anbefaldede_Pinde.svg" product_information_alt={`De anbefalede pinde er ${recommended_needles}`} product_information={recommended_needles} />
      </div>
      <div className="flex gap-x-14">
        <ProductInformationCard product_information_icon="/assets/icons/Løbelængde.svg" product_information_alt={`Løbelængden er ${length}`} product_information={length} />
        <ProductInformationCard product_information_icon="/assets/icons/Vask.svg" product_information_alt={`Vask instruktioner: ${washing_instructions}`} product_information={washing_instructions} />
      </div>
    </section>
  );
};

export default ProductInformationContainer;
