import Header from "@/components/GlobalComponents/Header/Header";
import SubHero from "@/components/GlobalComponents/SubHero";
import ProductSection from "@/components/ProductSite/ProductSection";
import ProductSiteCategoriesContainer from "@/components/ProductSite/ProductSiteCategoriesContainer";
import Footer from "@/components/GlobalComponents/Footer/Footer";

export default async function ProductSite({ searchParams }) {
  return (
    <div>
      <Header />
      <SubHero
        img="/assets/garn_subhero.jpg"
        title="Garn"
        description="Gå på opdagelse i vores udvalg af garn i forskellige kvaliteter, farver og materialer – perfekt til dit næste kreative projekt."
      />
      <ProductSiteCategoriesContainer />
      <ProductSection searchParams={searchParams} />
      <Footer />
    </div>
  );
}
