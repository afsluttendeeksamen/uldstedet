import Header from "@/components/GlobalComponents/Header/Header";
import SubHero from "@/components/GlobalComponents/SubHero";
import ProductSection from "@/components/ProductSite/ProductSection";
import ProductSiteCategoriesContainer from "@/components/ProductSite/ProductSiteCategoriesContainer";
import Footer from "@/components/GlobalComponents/Footer/Footer";

export default async function ProductSite({ searchParams }) {
  return (
    <>
      <Header
        left_text={"Fri fragt på ordre over 500 DKK"}
        middel_text={"1-5 dages levering"}
        right_text={"Tlf: +45 45 88 10 88"}
      />
      <div className="flex flex-col gap-[var(--spacing-xl)]">
        <main className="flex flex-col gap-[var(--spacing-xl)]">
          <SubHero
            img="/assets/garn_subhero.jpg"
            title="Garn"
            description="Gå på opdagelse i vores udvalg af garn i forskellige kvaliteter, farver og materialer – perfekt til dit næste kreative projekt."
          />
          <ProductSiteCategoriesContainer />
          <ProductSection searchParams={searchParams} />
        </main>
        <Footer />
      </div>
    </>
  );
}
