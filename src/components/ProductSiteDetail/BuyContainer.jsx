import Image from "next/image";
import NumberOfItemContainer from "./NumberOfItemContainer";
import CtaButton from "../GlobalComponents/CtaButton";

const BuyContainer = ({ product_name, product_price }) => {
  return (
    <div>
      <Image src="/assets/test.png" width={25} height={25} alt="En billedeserie med billeder der viser garn fra butikken, butikkens udstillingsvindue samt strikketilbehør, som kan købes hos uldstedet" />
      <div>
        <p>{product_name}</p>
        <p>På lager</p>
      </div>
      <div>
        <NumberOfItemContainer product_price={product_price} />
        <CtaButton cta_button_text="Læg i kurv" />
      </div>
    </div>
  );
};

export default BuyContainer;
