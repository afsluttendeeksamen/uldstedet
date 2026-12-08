import Image from "next/image";

const ProductImage = ({ seletedColor, colors }) => {
  return (
    <div className="bg-[var(--color-card-bg)] py-20">
      <Image className="mx-auto" src={colors[seletedColor].image_full} width={300} height={300} alt={`${colors[seletedColor].number} ${colors[seletedColor].name}`} />
    </div>
  );
};

export default ProductImage;
