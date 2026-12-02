import Image from "next/image";
import NumberOfItemContainer from "./NumberOfItemContainer";
import CtaButton from "../GlobalComponents/CtaButton";

const BuyContainer = ({ product_name, product_price }) => {
  return (
    <section className="bg-[var(--color-card-bg)] p-4 flex justify-between flex-wrap gap-x-30">
      <div className="flex gap-4">
        <Image className="rounded-full w-[50px] h-[50px]" src="/assets/Color_test.jpg" width={50} height={50} alt="En billedeserie med billeder der viser garn fra butikken, butikkens udstillingsvindue samt strikketilbehør, som kan købes hos uldstedet" />
        <div>
          <p>{product_name}</p>
          <p>På lager</p>
        </div>
      </div>
      <div>
        <NumberOfItemContainer product_price={product_price} />
        <CtaButton cta_button_text="Læg i kurv" />
      </div>
    </section>
  );
};

export default BuyContainer;
