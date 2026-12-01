import ProductContainer from "@/components/ProductSiteDetail/ProductContainer";
import LatestContainer from "@/components/ProductSiteDetail/LatestContainer";
import Header from "@/components/GlobalComponents/Header/Header";

export default function ProductSiteDetail() {
  return (
    <section>
      <Header />
      <ProductContainer />
      <LatestContainer />
    </section>
  );
}
