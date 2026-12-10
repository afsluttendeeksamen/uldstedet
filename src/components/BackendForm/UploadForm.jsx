"use client";
import Image from "next/image";
import Link from "next/link";
import UploadColor from "./UploadColor";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";

// Zod skema til live valideringen
const uploadFormSchema = z.object({
  name: z.string().min(1, "Navn er pålrævet"),
  brand: z.string().min(1, "Mærke er pålrævet"),
  price: z.string().min(1, "Pris er pålrævet"),
  material: z.string().min(1, "Materiale er pålrævet"),
  gauge: z.string().min(1, "Strikkefasthed er pålrævet"),
  recommended_needles: z.string().min(1, "Anbefaldet pinde er pålrævet"),
  meter: z.string().min(1, "Løbelængde er pålrævet"),
  washing_instructions: z.string().min(1, "Vask er pålrævet"),
  description: z.string().min(1, "Beskrivelse er pålrævet"),
});

const UploadForm = () => {
  const [colorFormIsOpen, setColorFormIsOpen] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();

  const id = searchParams.get("id");

  // Hvis der er et id i URL køres funktionen fetchYarn
  useEffect(() => {
    if (id) {
      fecthYarn();
    }
  }, [id]);

  //Henter data om produktet, hvis man har trykket redigere, og der er et id i URL'en
  const fecthYarn = async () => {
    const response = await fetch(`https://aevgsntdoygowqbnpyil.supabase.co/rest/v1/yarn?id=eq.${id}`, {
      headers: {
        apikey: process.env.NEXT_PUBLIC_API_KEY,
      },
      cache: "no-store",
    });
    const yarn = await response.json();
    reset({
      name: yarn[0].name,
      brand: yarn[0].brand,
      price: String(yarn[0].price),
      material: yarn[0].material,
      gauge: yarn[0].gauge,
      recommended_needles: yarn[0].recommended_needles,
      meter: yarn[0].length,
      washing_instructions: yarn[0].washing_instructions,
      description: yarn[0].description,
    });
  };

  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting, isSubmitSuccessful },
  } = useForm({
    resolver: zodResolver(uploadFormSchema),
    mode: "onChange",
  });

  //Post til API'et
  const onSubmit = async (data) => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    await fetch("https://aevgsntdoygowqbnpyil.supabase.co/rest/v1/yarn", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
      },
      body: JSON.stringify({
        name: data.name,
        brand: data.brand,
        material: data.material,
        gauge: data.gauge,
        recommended_needles: data.recommended_needles,
        length: data.meter,
        washing_instructions: data.washing_instructions,
        price: data.price,
        description: data.description,
        image_url: "https://aevgsntdoygowqbnpyil.supabase.co/storage/v1/object/public/yarn_images/yarn_colors/Cashmere_klassik/image_full/Cashmere_klassik_185.png",
        key: "cashmereKlassik",
      }),
    });
  };

  return (
    <section>
      <h1>Udfyld formular</h1>
      <Image />
      <form onSubmit={handleSubmit(onSubmit)}>
        <input {...register("name")} placeholder="Garnnavn" type="text" />
        <input {...register("brand")} placeholder="Garnmærke" type="text" name="brand" />
        <input {...register("material")} placeholder="Materiale" type="text" name="material" />
        <input {...register("gauge")} placeholder="Strikkefasthed" type="text" name="gauge" />
        <input {...register("recommended_needles")} placeholder="Anbefaldet pinde" type="text" name="recommended_needles" />
        <input {...register("meter")} placeholder="Løbelængde" type="text" name="meter" />
        <input {...register("washing_instructions")} placeholder="Vask" type="text" name="washing_instructions" />

        <button onClick={() => setColorFormIsOpen(true)}>Tilføj farve</button>
        <input {...register("price")} placeholder="Pris" type="number" name="price" />
        <input {...register("description")} placeholder="Beskrivelse" type="text" name="description" />
        <button disabled={isSubmitting} type="submit">
          {isSubmitting ? "Uploader..." : "Upload produkt"}
        </button>
        {isSubmitSuccessful && (
          <dialog open>
            <p>Produktet er blevet uploadet!</p>
            <form method="dialog">
              <button onClick={() => reset()}> Upload nyt produkt </button>
              <button onClick={() => router.push("/BackendHome")}>Gå tilbage til produktlisten</button>
            </form>
          </dialog>
        )}
      </form>
      <Link href="/BackendHome">Gå tilbage til produktlisten</Link>
      {colorFormIsOpen && (
        <div className="absolute inset-0 flex justify-center items-center">
          <UploadColor setColorFormIsOpen={setColorFormIsOpen} />
        </div>
      )}
    </section>
  );
};

export default UploadForm;
