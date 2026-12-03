"use client";

import useCart from "@/store/cart";

const OrderDetails = () => {
  const { cart } = useCart();

  const totalItems = cart.reduce(
    (sum, product) => sum + product.quantity,
    0
  );

  const subtotal = cart.reduce(
    (sum, product) => sum + product.price * product.quantity,
    0
  );

  return (
    <section className="bg-[var(--color-card-bg)] rounded-lg max-w-sm p-5">
      <div>
        <h1 className="text-3xl">Ordreoversigt</h1>

        <div className="flex gap-4 mt-4 text-gray-700">
          <h2>Antal varer:</h2>
          <p>{totalItems}</p>
        </div>

        <div className="flex gap-4 mt-4 text-gray-700">
          <h2>Subtotal:</h2>
          <p>{subtotal.toFixed(2)} DKK</p>
        </div>

        <button className="bg-[var(--color-surface-highlight-secondary)] px-5 py-1 mt-5 text-white cursor-pointer rounded-[6px]">
          Gå til betaling
        </button>
      </div>
    </section>
  );
};

export default OrderDetails;