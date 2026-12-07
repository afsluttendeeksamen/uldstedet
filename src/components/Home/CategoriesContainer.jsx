import CategoriesCard from "./CategoriesCard";
import Link from "next/link";

const CategoriesContainer = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-[2rem]">
      <Link href="/ProductSite">
        <CategoriesCard category_image="/assets/categories/Category_Garn.png" category_image_alt_text="Garn" category="Garn" />
      </Link>
      <Link href={"/"}>
        <CategoriesCard category_image="/assets/categories/Category_Bøger.png" category_image_alt_text="Bøger" category="Bøger" />
      </Link>
      <Link href={"/"}>
        <CategoriesCard category_image="/assets/categories/Category_Opskrifter.png" category_image_alt_text="Opskrifter" category="Opskrifter" />
      </Link>
      <Link href={"/"}>
        <CategoriesCard category_image="/assets/categories/Category_Gavekort.png" category_image_alt_text="Gavekort" category="Gavekort" />
      </Link>
      <Link href={"/"}>
        <CategoriesCard category_image="/assets/categories/Category_Strikketilbehør.png" category_image_alt_text="Strikketilbehør" category="Strikketilbehør" />
      </Link>
      <Link href={"/"}>
        <CategoriesCard category_image="/assets/categories/Category_OmOs.png" category_image_alt_text="Om os" category="Om os" />
      </Link>
    </div>
  );
};

export default CategoriesContainer;
