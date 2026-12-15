import ProductContainer from "@/components/ProductSiteDetail/ProductContainer";
import LatestContainer from "@/components/ProductSiteDetail/LatestContainer";
import Header from "@/components/GlobalComponents/Header/Header";
import Footer from "@/components/GlobalComponents/Footer/Footer";

const productSiteDetail = async ({ params }) => {
  const { id } = await params;
  console.log(id);

  const response_yarn = await fetch(
    `https://aevgsntdoygowqbnpyil.supabase.co/rest/v1/yarn?id=eq.${id}&select=*`,
    {
      headers: {
        apikey: process.env.NEXT_PUBLIC_API_KEY,
      },
      cache: "no-store",
    },
  );

  const products = await response_yarn.json();
  const product = products[0];
  console.log(product);

  const response_colors = await fetch(
    `https://aevgsntdoygowqbnpyil.supabase.co/rest/v1/colors?yarn_id=eq.${id}&order=id.asc&select=*`,
    {
      headers: {
        apikey: process.env.NEXT_PUBLIC_API_KEY,
      },
      cache: "no-store",
    },
  );

  const colors = await response_colors.json();
  console.log(colors);
  return (
    <>
      <Header
        left_text={"Fri fragt på ordre over 500 DKK"}
        middel_text={"1-5 dages levering"}
        right_text={"Tlf: +45 45 88 10 88"}
      />
      <main className="flex flex-col gap-[var(--spacing-xl)]">
        <ProductContainer product={product} colors={colors} />
      </main>
      <Footer />
    </>
  );
};

export default productSiteDetail;
