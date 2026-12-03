import CategoriesCard from "./CategoriesCard";
import Link from "next/link";

const CategoriesContainer = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 maxwidth mx-auto">
      <Link href="/ProductSite">
      <CategoriesCard category_image="/assets/categories/Category_Garn.png" category_image_alt_text="Garn" category="Garn" />
      </Link>
      <CategoriesCard category_image="/assets/categories/Category_Bøger.png" category_image_alt_text="Bøger" category="Bøger" />
      <CategoriesCard category_image="/assets/categories/Category_Opskrifter.png" category_image_alt_text="Opskrifter" category="Opskrifter" />
      <CategoriesCard category_image="/assets/categories/Category_Gavekort.png" category_image_alt_text="Gavekort" category="Gavekort" />
      <CategoriesCard category_image="/assets/categories/Category_Strikketilbehør.png" category_image_alt_text="Strikketilbehør" category="Strikketilbehør" />
      <CategoriesCard category_image="/assets/categories/Category_OmOs.png" category_image_alt_text="Om os" category="Om os" />
    </div>
  );
};

export default CategoriesContainer;