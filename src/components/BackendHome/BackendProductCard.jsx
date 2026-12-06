import { IoCloseOutline } from "react-icons/io5";

const BackendProductCard = ({ id, title, index }) => {
  return (
    <section className={`flex justify-between ${index % 2 === 0 ? "bg-[#E6E9DA]" : "bg-[var(--color-card-bg)]"}`}>
      <p>{title}</p>
      <div>
        <button>Rediger</button>
        <button>
          <IoCloseOutline />
        </button>
      </div>
    </section>
  );
};

export default BackendProductCard;
