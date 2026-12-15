"use client"
import { IoCloseOutline } from "react-icons/io5";
import { useRouter } from "next/navigation";

const BackendProductCard = ({ id, title, index }) => {
  const router = useRouter();
  return (
    <section className={`flex justify-between ${index % 2 === 0 ? "bg-[#E6E9DA]" : "bg-[var(--color-card-bg)]"}`}>
      <p>{title}</p>
      <div>
        <button className="cursor-pointer hover:underline" onClick={() => router.push(`BackendForm?id=${id}`)}>
          Rediger
        </button>
        <button className="cursor-pointer">
          <IoCloseOutline />
        </button>
      </div>
    </section>
  );
};

export default BackendProductCard;
