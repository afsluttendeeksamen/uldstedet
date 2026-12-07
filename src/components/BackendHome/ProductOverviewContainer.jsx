"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import BackendProductCard from "./BackendProductCard";
import CtaButton from "../GlobalComponents/CtaButton";

export default function ProductOverviewContainer() {
  const [products, setProducts] = useState([]);
  const router = useRouter();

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

  return (
    <section className="px-[2rem]">
      <div className="flex justify-between">
        <h1>Produktliste</h1>
        <CtaButton cta_button_text="Tilføj nyt produkt" onClick={() => router.push("/BackendForm")} />
      </div>
      <div>
        {products.map((product, index) => (
          <BackendProductCard key={product.id} id={product.id} title={product.name} index={index} />
        ))}
      </div>
    </section>
  );
}
