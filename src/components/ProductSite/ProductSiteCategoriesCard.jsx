"use client";

import { useRouter } from "next/navigation";

const ProductSiteCategoriesCard = ({ title }) => {
  const router = useRouter();

  return (
    <button
      className="bg-[#E6E9DA] rounded-[6px] w-full py-2 text-center cursor-pointer"
      onClick={() =>
  router.push(
    title === "Alle"
      ? "/ProductSite"
      : `?brand=${encodeURIComponent(title)}`,
    { scroll: false }
  )
}
    >
      {title}
    </button>
  );
};

export default ProductSiteCategoriesCard;