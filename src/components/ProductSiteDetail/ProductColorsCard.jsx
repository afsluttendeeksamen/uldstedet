import Image from "next/image";

const ProductColorsCard = ({ setSeletedColor, setQuantity, color }) => {
  return (
    <div className="flex flex-col items-center">
      <button
        className="cursor-pointer"
        onClick={() => {
          setSeletedColor(color.number);
          setQuantity(1);
        }}
      >
        <Image className="rounded-full" src={color.image_color} width={50} height={50} alt={`${color.number} ${color.name}`} />
      </button>
      <p>{color.number}</p>
    </div>
  );
};

export default ProductColorsCard;
