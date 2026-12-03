import ProductSiteCategoriesCard from "./ProductSiteCategoriesCard";

const ProductSiteCategoriesContainer = () => {
  return (
    <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <FetchCategories />
    </section>
  );
};

const FetchCategories = async () => {
  try {
    const response = await fetch(
      "https://aevgsntdoygowqbnpyil.supabase.co/rest/v1/yarnCategories",
      {
        headers: {
          apikey: process.env.NEXT_PUBLIC_API_KEY,
        },
      }
    );

    const categories = await response.json();

    return (
      <>
        <ProductSiteCategoriesCard title="Alle" />

        {categories.map((category) => (
          <ProductSiteCategoriesCard
            key={category.id}
            title={category.category}
          />
        ))}
      </>
    );
  } catch (error) {
    return <p>Der skete en fejl.</p>;
  }
};

export default ProductSiteCategoriesContainer;