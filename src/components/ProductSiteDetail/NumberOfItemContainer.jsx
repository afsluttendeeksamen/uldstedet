"use client";
import { AiOutlinePlus } from "react-icons/ai";
import { AiOutlineMinus } from "react-icons/ai";
import { useState } from "react";

const NumberOfItemContainer = ({ product_price }) => {
  const [numberOfItems, setNumberOfItems] = useState(1);
  const price = product_price;

  return (
    <section className="flex gap-4">
      <div className="flex gap-2">
        <button className="bg-white shadow py-2 p-1 cursor-pointer" onClick={() => setNumberOfItems(Math.max(1, Number(numberOfItems - 1)))}>
          <AiOutlineMinus />
        </button>

        <input className="bg-white w-6 text-center shadow  [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none" type="number" value={numberOfItems} min={1} onChange={(e) => setNumberOfItems(e.target.value === "" ? "" : Number(e.target.value))} />

        <button className="bg-white shadow py-2 px-1 cursor-pointer" onClick={() => setNumberOfItems(Math.min(5, Number(numberOfItems + 1)))}>
          <AiOutlinePlus />
        </button>
      </div>
      <div>
        <p>{price * numberOfItems} DKK</p>
      </div>
    </section>
  );
};

export default NumberOfItemContainer;
