import Image from "next/image";
import Link from "next/link";

const ProductCard = ({ id, title, price, product_image }) => {
  return (
    <Link href={`/ProductSiteDetail/${id}`} className="">
      <section className="bg-[var(--color-card-bg)] rounded-xl p-5 flex flex-col items-center justify-center text-center w-full transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
        <Image src={product_image} width={220} height={220} alt={title} className="w-[200px] h-[200px] object-cover" />

        <h5>{title}</h5>

        <p>Pris {price} DKK</p>
      </section>
    </Link>
  );
};

export default ProductCard;
