import Image from "next/image";
import Link from "next/link";

const ProductCard = ({ id, title, price, product_image }) => {
  return (
    <Link href={`/ProductSiteDetail/${id}`}>
      <section className="bg-[var(--color-card-bg)] rounded-xl p-5 flex flex-col items-center justify-center text-center max-w-[260px] min-h-[300px] mx-auto">

        <Image
          src={product_image}
          width={220}
          height={220}
          alt={title}
          className="w-full max-w-[240px] h-[220px] object-contain"
        />

        <h5>
          {title}
        </h5>

        <p>
          Pris {price} DKK
        </p>

      </section>
    </Link>
  );
};

export default ProductCard;