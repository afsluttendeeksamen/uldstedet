import Image from "next/image";

const ProductImage = ({ activeColor }) => {
  console.log("hej6534656", activeColor);
  return (
    <div className="bg-[var(--color-card-bg)] py-20">
      <Image className="mx-auto" src={activeColor.image_full} width={300} height={300} alt={`${activeColor.number} ${activeColor.name}`} />
    </div>
  );
};

export default ProductImage;
