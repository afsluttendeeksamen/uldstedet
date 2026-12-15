import ProductCard from "../GlobalComponents/ProductCard";

const ProductSection = async ({ title, searchParams }) => {
  const { brand } = await searchParams;

  const response = await fetch("https://aevgsntdoygowqbnpyil.supabase.co/rest/v1/yarn", {
    headers: {
      apikey: process.env.NEXT_PUBLIC_API_KEY,
    },
    cache: "no-store",
  });

  const products = await response.json();

  // Filtrer produkterne, hvis der valgt en kategori, som bliver læst gennem URL'en
  const filteredProducts = brand ? products.filter((product) => product.brand === brand) : products;

  return (
    <section>
      <h2>{title}</h2>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4 justify-items-center">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} id={product.id} title={product.name} price={product.price} product_image={product.image_url} />
        ))}
      </div>
    </section>
  );
};

export default ProductSection;
