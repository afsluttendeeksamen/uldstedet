import Image from "next/image";

const ProductCard = ({ title, price, product_image }) => {
  return (
    <section>
      <Image src={product_image} width={200} height={200} alt={title} />
      <h5>{title}</h5>
      <p>{price}</p>
    </section>
  );
};

export default ProductCard;
