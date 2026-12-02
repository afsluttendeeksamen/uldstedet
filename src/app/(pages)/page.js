import Header from "@/components/GlobalComponents/Header/Header";
import CategoriesContainer from "@/components/Home/CategoriesContainer";
import Hero from "@/components/Home/Hero";
import NewsContainer from "@/components/Home/NewsContainer";
import InspirationContainer from "@/components/Home/InspirationContainer";
import VisitUsContainer from "@/components/Home/VisitUsContainer";
import Footer from "@/components/GlobalComponents/Footer/Footer";

export default function Home() {
  return (
    <div>
      <Header />
      <div className="flex flex-col gap-[var(--spacing-4xl)]">
        <Hero />
        <NewsContainer />
        <CategoriesContainer />
        <InspirationContainer />
        <VisitUsContainer />
        <Footer />
      </div>
    </div>
  );
}
