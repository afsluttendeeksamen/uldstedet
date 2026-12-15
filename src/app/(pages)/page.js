import Header from "@/components/GlobalComponents/Header/Header";
import CategoriesContainer from "@/components/Home/CategoriesContainer";
import Hero from "@/components/Home/Hero";
import NewsContainer from "@/components/Home/NewsContainer";
import InspirationContainer from "@/components/Home/InspirationContainer";
import VisitUsContainer from "@/components/Home/VisitUsContainer";
import Footer from "@/components/GlobalComponents/Footer/Footer";

export default function Home() {
  return (
    <>
      <Header
        left_text={"Fri fragt på ordre over 500 DKK"}
        middel_text={"1-5 dages levering"}
        right_text={"Tlf: +45 45 88 10 88"}
      />
      <div className="flex flex-col gap-[var(--spacing-4xl)]">
        <main className="flex flex-col gap-[var(--spacing-4xl)]">
          <Hero />
          <NewsContainer />
          <CategoriesContainer />
          <InspirationContainer />
          <VisitUsContainer />
        </main>
        <Footer />
      </div>
    </>
  );
}
