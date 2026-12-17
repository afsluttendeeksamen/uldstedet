import Image from "next/image";

const CategoriesCard = ({ category_image, category_image_alt_text, category }) => {
  return (
    <div className="relative aspect-[1.42] overflow-hidden rounded-md hover:scale-105 transition-transform duration-300">
      <Image
        src={category_image}
        width={300}
        height={300}
        alt={category_image_alt_text}
        className="w-full h-full object-cover"
      />

      <div className="absolute inset-0 bg-black/15"></div>

      <h1 className="absolute inset-0 flex items-center justify-center text-white font-serif text-2xl text-center hover:underline decoration-2">
        {category}
      </h1>
    </div>
  );
};

export default CategoriesCard;