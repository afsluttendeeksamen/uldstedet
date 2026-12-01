import BackendProductCard from "./BackendProductCard";

const ProductOverviewContainer = () => {
    return ( 
        <section>
        <Fetchproduct/>

        </section>
     );
}

const Fetchproduct = async () => {
  "use server";
  try {
    const response = await fetch("https://aevgsntdoygowqbnpyil.supabase.co/rest/v1/yarn", {
      headers: {
        apikey: process.env.API_KEY,
      },
    });
    const products = await response.json();

    console.log(products[0].image_url);

    return products.map((product) => {
      return (
        <div key={product.id}>
          <BackendProductCard id={product.id} title={product.name} />
        </div>
      );
    });
  } catch (error) {
    return <p>Der skete en fejl.....</p>;
  }
};

export default ProductOverviewContainer;