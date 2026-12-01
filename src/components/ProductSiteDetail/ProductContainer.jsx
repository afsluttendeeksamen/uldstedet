import ProductImage from "../GlobalComponents/ProductImage";
import ProductColorsContainer from "./ProductColorsContainer";
import ProductInformationContainer from "./ProductInformationContainer";
import ByeContainer from "./BuyContainer";

const ProductContainer = ({ product }) => {
  return (
    <div>
      <ProductImage />
      <div>
        <h1>{product.name}</h1>
        <h4>{product.material}</h4>
        <ProductInformationContainer gauge={product.gauge} recommended_needles={product.recommended_needles} length={product.length} washing_instructions={product.washing_instructions} />
        <ProductColorsContainer />
        <ByeContainer />
        <h4>Beskrivelse</h4>
        <div className="line"></div>
        <p>{product.description}</p>
      </div>
    </div>
  );
};

export default ProductContainer;
