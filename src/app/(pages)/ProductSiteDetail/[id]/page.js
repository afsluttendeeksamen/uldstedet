import ProductContainer from "@/components/ProductSiteDetail/ProductContainer";
import LatestContainer from "@/components/ProductSiteDetail/LatestContainer";
import Header from "@/components/GlobalComponents/Header/Header";
import Footer from "@/components/GlobalComponents/Footer/Footer";

const productSiteDetail = async ({ params }) => {
  const { id } = await params;
  console.log(id);

  const response = await fetch(`https://aevgsntdoygowqbnpyil.supabase.co/rest/v1/yarn?id=eq.${id}&select=*`, {
    headers: {
      apikey: process.env.NEXT_PUBLIC_API_KEY,
    },
    cache: "no-store",
  });

  const products = await response.json();
  const product = products[0];
  console.log(product);

  return (
    <>
      <Header left_text={"Fri fragt på ordre over 500 DKK"} middel_text={"1-5 dages levering"} right_text={"Tlf: +45 45 88 10 88"} />
      <main>
        <ProductContainer product={product} />
        <LatestContainer />
      </main>
      <Footer />
    </>
  );
};

export default productSiteDetail;
