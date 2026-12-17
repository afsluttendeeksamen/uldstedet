import ProductSiteCategoriesCard from "./ProductSiteCategoriesCard";

const ProductSiteCategoriesContainer = async () => {
  const response = await fetch("https://aevgsntdoygowqbnpyil.supabase.co/rest/v1/yarnCategories?order=id.asc", {
    headers: {
      apikey: process.env.NEXT_PUBLIC_API_KEY,
    },
    cache: "no-store",
  });

  const categories = await response.json();

  return (
    <section className="grid grid-cols-2 md:grid-cols-4 gap-4 px-2">
      {categories.map((category) => (
        <ProductSiteCategoriesCard key={category.id} title={category.category} />
      ))}
    </section>
  );
};

export default ProductSiteCategoriesContainer;
