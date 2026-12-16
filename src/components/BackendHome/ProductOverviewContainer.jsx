"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import BackendProductCard from "./BackendProductCard";
import CtaButton from "../GlobalComponents/CtaButton";

export default function ProductOverviewContainer() {
  const [products, setProducts] = useState([]);
  const router = useRouter();
  const [showMenu, setShowMenu] = useState(false);

  useEffect(() => {
    const fetchProducts = async () => {
      const response = await fetch("https://aevgsntdoygowqbnpyil.supabase.co/rest/v1/yarn", {
        headers: {
          apikey: process.env.NEXT_PUBLIC_API_KEY,
        },
      });

      const data = await response.json();
      setProducts(data);
    };

    fetchProducts();
  }, []);

  const handleDelete = async (id) => {
      console.log("handleDelete bliver kaldt med ID:", id);

  const response = await fetch(
    `https://aevgsntdoygowqbnpyil.supabase.co/rest/v1/yarn?id=eq.${id}`,
    {
      method: "DELETE",
      headers: {
        apikey: process.env.NEXT_PUBLIC_API_KEY,
          Prefer: "return=representation",

      },
    }
  );
setProducts((prev) =>
  prev.filter((product) => product.id !== id)
);

};


  return (
    <section className="px-[2rem]">
      <div className="flex justify-between">
        <h1>Produktliste</h1>
<div
  className="relative inline-block"
  onMouseEnter={() => setShowMenu(true)}
  onMouseLeave={() => setShowMenu(false)}
>
  <CtaButton
    cta_button_text="Tilføj nyt produkt"
    onClick={() => setShowMenu(!showMenu)}
  />

  <div
    className={`absolute z-10 w-full origin-top rounded-b-md bg-white shadow-md transition-opacity duration-200 ${
      showMenu
        ? "visible opacity-100"
        : "invisible opacity-0"
    }`}
  >
    <button
      onClick={() => router.push("/BackendForm")}
      className="w-full cursor-pointer px-4 py-3 text-left hover:underline"
    >
      Garn
    </button>
  </div>
</div>
</div>
      <div>
        {products.map((product, index) => (
          <BackendProductCard key={product.id} id={product.id} title={product.name} index={index}  onDelete={() => handleDelete(product.id)} />
        ))}
      </div>
    </section>
  );
}
