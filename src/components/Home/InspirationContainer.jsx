import Image from "next/image";
import { HiArrowLongRight } from "react-icons/hi2";
import Link from "next/link";

const InspirationContainer = () => {
  return (
    <div className="maxwidth grid grid-cols-2">
      <Image src="/assets/Strikkeprojekt.jpg" width={610} height={700} alt="" />
      <div className="flex flex-col justify-center">
  <div className="bg-[var(--color-card-bg)] p-6">
    <h1 className="text-[length:var(--step-h1)]">
      Find dit næste strikkeprojekt
    </h1>

    <p className="text-[length:var(--step-p)]">
      Lad dig inspirere af vores opskrifter, og find dit næste projekt blandt
      vores udvalg af garn og strikkekits.
    </p>

    <div className="flex items-center gap-2">
      <HiArrowLongRight />
      <Link href="/">Udforsk opskrifter</Link>
    </div>
  </div>
</div>
    </div>
  );
};

export default InspirationContainer;
