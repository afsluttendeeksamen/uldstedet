import ProductCard from "../GlobalComponents/ProductCard";

const ProductSection = async ({ title, searchParams }) => {
  const { brand } = await searchParams;

  try {
    const response = await fetch(
      "https://aevgsntdoygowqbnpyil.supabase.co/rest/v1/yarn",
      {
        headers: {
          apikey: process.env.NEXT_PUBLIC_API_KEY,
        },
      }
    );

    const products = await response.json();

    const filteredProducts = brand
      ? products.filter((product) => product.brand === brand)
      : products;

    return (
      <section>
        <h2>{title}</h2>

        <div className="flex flex-wrap gap-4 justify-center">
          {filteredProducts.map((product) => (
            <div key={product.id}>
              <ProductCard
                id={product.id}
                title={product.name}
                price={product.price}
                product_image={product.image_url}
              />
            </div>
          ))}
        </div>
      </section>
    );
  } catch (error) {
    return <p>Der skete en fejl.</p>;
  }
};

export default ProductSection;