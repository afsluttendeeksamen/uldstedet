"use client";

import { HiOutlineShoppingBag } from "react-icons/hi2";
import useCart from "@/store/cart";
import Link from "next/link";

const Basket = () => {
  const cart = useCart((state) => state.cart);

  const totalItems = cart.reduce(
    (total, product) => total + product.quantity,
    0
  );

  return (
    <Link href="/Cart" className="relative">
      <HiOutlineShoppingBag size={28} />

      {totalItems > 0 && (
        <span className="absolute -top-2 -right-2 bg-[var(--color-surface-highlight-secondary)] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
          {totalItems}
        </span>
      )}
    </Link>
  );
};

export default Basket;