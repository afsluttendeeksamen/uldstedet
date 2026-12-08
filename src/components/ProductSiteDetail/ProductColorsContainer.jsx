import ProductColorsCard from "./ProductColorsCard";

const ProductColorsContainer = ({ colors }) => {
  return (
    <section className="flex flex-wrap gap-4">
      {colors.map((color) => (
        <ProductColorsCard product_color_image={color.image_color} product_color_image_alt={`${color.number} ${color.name}`} product_color_number={color.number} />
      ))}
    </section>
  );
};

export default ProductColorsContainer;
