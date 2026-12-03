
"use client";

import useCart from "@/store/cart";
import Image from "next/image";
import OrderDetails from "@/components/GlobalComponents/OrderDetails";

const CartContainer = () => {
  const cart = useCart((state) => state.cart);
  const removeCart = useCart((state) => state.removeCart);

  return (
    <section>
      <h1>Min kurv</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="md:col-span-2 flex flex-col gap-5">
          {cart.map((product) => (
            <div
              key={product.id}
              className="bg-[var(--color-card-bg)] rounded-xl p-5 flex gap-5"
            >
              <Image
                src={product.img}
                width={150}
                height={150}
                alt={product.title}
                className="w-[120px] h-[120px] object-cover rounded-lg"
              />

              <div>
                <h2>{product.title}</h2>
                <p>{product.price} DKK</p>
                <p>Antal: {product.quantity}</p>

                <button
                  onClick={() => removeCart(product.id)}
                  className="underline cursor-pointer mt-3"
                >
                  Slet produkt
                </button>
              </div>
            </div>
          ))}
        </div>

        <OrderDetails />
      </div>
    </section>
  );
};

export default CartContainer;
