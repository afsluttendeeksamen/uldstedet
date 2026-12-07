import Image from "next/image";
import { HiArrowLongRight } from "react-icons/hi2";
import Link from "next/link";

const InspirationContainer = () => {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2">
      <Image src="/assets/Strikkeprojekt.jpg" width={610} height={700} alt="En klassisk strikket cashmere strik fyldt med farver og med design fra Petiteknit" className="w-full h-full object-cover" />

      <div className="flex flex-col justify-center primaryBackground  p-6 relative mt-8 mx-4 md:mt-0 md:ml-0 md:mx-0">
        <div className="">
          <h1>Find dit næste strikkeprojekt</h1>

          <p>Lad dig inspirere af vores opskrifter, og find dit næste projekt blandt vores udvalg af garn og strikkekits.</p>

          <div className="flex items-center gap-2">
            <HiArrowLongRight />
            <Link href="/">Udforsk opskrifter</Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InspirationContainer;
