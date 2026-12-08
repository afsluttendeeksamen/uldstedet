"use client";

import { AiOutlinePlus, AiOutlineMinus } from "react-icons/ai";

const NumberOfItemContainer = ({ product_price, quantity, setQuantity, inventory, expected_inventory }) => {
  // Bestemmer det makimale antal produkter man kan ligge i kurven
  const maxQuantity = inventory !== 0 ? inventory : expected_inventory;

  return (
    <section className="flex gap-4">
      <div className="flex gap-2">
        <button className="bg-white shadow py-2 p-1 cursor-pointer" onClick={() => setQuantity(Math.max(1, quantity - 1))}>
          <AiOutlineMinus />
        </button>

        <input
          className="bg-white w-10 text-center shadow [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
          type="number"
          value={quantity}
          onChange={(e) => {
            const value = Number(e.target.value);

            if (value >= 1 && value <= maxQuantity) {
              setQuantity(value);
            } else {
              setQuantity(1);
            }
          }}
        />

        <button className="bg-white shadow py-2 px-1 cursor-pointer" onClick={() => setQuantity(Math.min(maxQuantity, quantity + 1))}>
          <AiOutlinePlus />
        </button>
      </div>

      <div>
        <p>{product_price * quantity} DKK</p>
      </div>
    </section>
  );
};

export default NumberOfItemContainer;
