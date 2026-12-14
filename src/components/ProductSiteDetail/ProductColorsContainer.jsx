import ProductColorsCard from "./ProductColorsCard";

const ProductColorsContainer = ({ colors, setSeletedColor, setQuantity }) => {
  return (
    <section className="flex flex-wrap gap-4">
      {colors.map((color, i) => (
        <ProductColorsCard key={i} setSeletedColor={setSeletedColor} setQuantity={setQuantity} color_id={color.id} product_color_image={color.image_color} product_color_image_alt={`${color.number} ${color.name}`} product_color_number={color.number} color={color} />
      ))}
    </section>
  );
};

export default ProductColorsContainer;
