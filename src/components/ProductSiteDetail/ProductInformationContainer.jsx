import ProductInformationCard from "./ProductInformationCard";

const ProductInformationContainer = ({ gauge, recommended_needles, washing_instructions, length }) => {
  return (
    <section className="grid grid-cols-2 md:grid-cols-4 ">
      <ProductInformationCard product_information_icon="/assets/icons/Strikkefasthed.svg" product_information_alt="Strikkefasthed" product_information={gauge} />
      <ProductInformationCard product_information_icon="/assets/icons/Anbefaldede_Pinde.svg" product_information_alt="Anbefalede pinde" product_information={recommended_needles} />
      <ProductInformationCard product_information_icon="/assets/icons/Løbelængde.svg" product_information_alt="Løbelængde" product_information={length} />
      <ProductInformationCard product_information_icon="/assets/icons/Vask.svg" product_information_alt="Vask" product_information={washing_instructions} />
    </section>
  );
};

export default ProductInformationContainer;
