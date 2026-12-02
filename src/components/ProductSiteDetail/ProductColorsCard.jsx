import Image from "next/image";

const ProductColorsCard = ({ product_color_image, product_color_image_alt, product_color_number }) => {
  return (
    <div className="flex flex-col items-center">
      <button className="cursor-pointer">
        <Image className="rounded-full" src={product_color_image} width={50} height={50} alt={product_color_image_alt} />
      </button>
      <p>{product_color_number}</p>
    </div>
  );
};

export default ProductColorsCard;
