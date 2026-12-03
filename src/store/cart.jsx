import { create } from "zustand";
import { persist } from "zustand/middleware";

const useCart = create(
  persist(
    (set, get) => ({
      cart: [],

      setCart: (product, quantity) =>
        set((state) => ({
          cart: [
            ...state.cart,
            {
              ...product,
              quantity: quantity,
            },
          ],
        })),

      removeCart: (id) =>
        set((state) => ({
          cart: state.cart.filter(
            (cartProduct) => cartProduct.id !== id
          ),
        })),
    }),
    {
      name: "cart",
    }
  )
);

export default useCart;