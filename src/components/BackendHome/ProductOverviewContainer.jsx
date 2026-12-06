"use client";

import { useEffect, useState } from "react";
import BackendProductCard from "./BackendProductCard";

export default function ProductOverviewContainer() {
  const [products, setProducts] = useState([]);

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
    <section>
      {products.map((product) => (
        <BackendProductCard key={product.id} id={product.id} title={product.name} />
      ))}
    </section>
  );
}
