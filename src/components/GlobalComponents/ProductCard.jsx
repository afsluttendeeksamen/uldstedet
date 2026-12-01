import Image from "next/image";
import Link from "next/link";

const ProductCard = ({ id, title, price, product_image }) => {
  return (
    <Link href={`/ProductSiteDetail/${id}`}>
      <section>
        <Image src={product_image} width={200} height={200} alt={title} />
        <h5>{title}</h5>
        <p>{price}</p>
      </section>
    </Link>
  );
};

export default ProductCard;
