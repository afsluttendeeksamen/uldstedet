import Image from "next/image";

const ProductImage = ({ detail_product_image, detail_product_image_alt }) => {
  return (
    <div className="bg-[var(--color-card-bg)] py-20">
      <Image className="mx-auto" src={detail_product_image} width={300} height={300} alt={detail_product_image_alt} />
    </div>
  );
};

export default ProductImage;
