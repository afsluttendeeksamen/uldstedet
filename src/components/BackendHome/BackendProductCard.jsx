"use client"
import { IoCloseOutline } from "react-icons/io5";
import { useRouter } from "next/navigation";

const BackendProductCard = ({ id, title, index, onDelete }) => {
  const router = useRouter();
  return (
    <section className={`px-2 py-3 flex justify-between ${index % 2 === 0 ? "bg-[#E6E9DA]" : "bg-[var(--color-card-bg)]"}` } >
      <p>{title}</p>
      <div className="flex items-center gap-4">
        <button className="cursor-pointer hover:underline" onClick={() => router.push(`BackendForm?id=${id}`)}>
          Rediger
        </button>
        <button
  onClick={() => {
    console.log("Der er klikket på X", id);
    onDelete();
  }}
  className="cursor-pointer"
>
  <IoCloseOutline />
</button>
      </div>
    </section>
  );
};

export default BackendProductCard;
