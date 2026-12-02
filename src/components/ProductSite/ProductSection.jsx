import ProductCard from "../GlobalComponents/ProductCard";

const ProductSection = ({ title }) => {
  return (
    <section>
      <h2>{title}</h2>
      <div className="flex flex-wrap gap-4 justify-center">
        <Fetchproduct />
      </div>
    </section>
  );
};

const Fetchproduct = async () => {
  "use server";
  try {
    const response = await fetch("https://aevgsntdoygowqbnpyil.supabase.co/rest/v1/yarn", {
      headers: {
        apikey: process.env.NEXT_PUBLIC_API_KEY,
      },
    });
    const products = await response.json();

    console.log(products[0].image_url);

    return products.map((product) => {
      return (
        <div key={product.id}>
          <ProductCard id={product.id} title={product.name} price={product.price} product_image={product.image_url} />
        </div>
      );
    });
  } catch (error) {
    return <p>Der skete en fejl.....</p>;
  }
};

export default ProductSection;
