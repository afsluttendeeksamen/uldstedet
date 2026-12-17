"use client";
import Image from "next/image";
import { HiArrowLongRight } from "react-icons/hi2";
import Link from "next/link";

const InspirationContainer = () => {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 relative ">
      <Image src="/assets/Strikkeprojekt.jpg" width={610} height={700} alt="En klassisk strikket cashmere strik fyldt med farver og med design fra Petiteknit" className="w-full h-full object-cover pr-32 md:pr-0" />

      <div className="flex flex-col justify-center absolute bottom-0 -translate-x-[15%] -translate-y-[-40%] left-1/3 md:translate-x-0 md:translate-y-0 md:relative md:left-0 md:bottom-0">
        <div className="primaryBackground flex flex-col w-fit px-8 py-6 gap-[var(--spacing-sm)]">
          <h1>Find dit næste strikkeprojekt</h1>

          <p>Lad dig inspirere af vores opskrifter, og find dit næste projekt blandt vores udvalg af garn og strikkekits.</p>

          <div className="flex items-center gap-2 hover:underline">
            <HiArrowLongRight />
            <Link href="/" className="font-[family-name:var(--font-inria-serif)]">
              Udforsk opskrifter
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InspirationContainer;
