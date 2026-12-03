"use client";

import { AiOutlinePlus, AiOutlineMinus } from "react-icons/ai";
import { useState } from "react";

const NumberOfItemContainer = ({ product_price, onQuantityChange }) => {
  const [numberOfItems, setNumberOfItems] = useState(1);

  const updateQuantity = (quantity) => {
    setNumberOfItems(quantity);
    onQuantityChange(quantity);
  };

  return (
    <section className="flex gap-4">
      <div className="flex gap-2">
        <button
          className="bg-white shadow py-2 p-1 cursor-pointer"
          onClick={() => updateQuantity(Math.max(1, numberOfItems - 1))}
        >
          <AiOutlineMinus />
        </button>

        <input
          className="bg-white w-6 text-center shadow [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
          type="number"
          value={numberOfItems}
          min={1}
          max={5}
          onChange={(e) => {
            const value = Number(e.target.value);
            if (value >= 1 && value <= 5) {
              updateQuantity(value);
            }
          }}
        />

        <button
          className="bg-white shadow py-2 px-1 cursor-pointer"
          onClick={() => updateQuantity(Math.min(5, numberOfItems + 1))}
        >
          <AiOutlinePlus />
        </button>
      </div>

      <div>
        <p>{product_price * numberOfItems} DKK</p>
      </div>
    </section>
  );
};

export default NumberOfItemContainer;