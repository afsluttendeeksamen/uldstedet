"use client";
import Image from "next/image";
import Link from "next/link";
import UploadColor from "./UploadColor";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";
import ProductColorsCard from "../ProductSiteDetail/ProductColorsCard";
import ImageUpload from "./ImageUpload";
import CtaButton from "../GlobalComponents/CtaButton";
import { HiArrowLongRight } from "react-icons/hi2";


// Zod skema til live valideringen
const uploadFormSchema = z.object({
  name: z.string().min(1, "Navn er påkrævet"),
  brand: z.string().min(1, "Mærke er påkrævet"),
  price: z.string().min(1, "Pris er påkrævet"),
  material: z.string().min(1, "Materiale er påkrævet"),
  gauge: z.string().min(1, "Strikkefasthed er påkrævet"),
  recommended_needles: z.string().min(1, "Anbefaldet pinde er påkrævet"),
  meter: z.string().min(1, "Løbelængde er påkrævet"),
  washing_instructions: z.string().min(1, "Vask er påkrævet"),
  description: z.string().min(1, "Beskrivelse er påkrævet"),
});

const UploadForm = () => {
  // States
  const [colorFormIsOpen, setColorFormIsOpen] = useState(false);
  const [uploadedColors, setUploadedColors] = useState([]);
  const [productImage, setProductImage] = useState(null);
  const [colors, setColors] = useState([]);

  // Indbyggede Next.js funktioner
  const router = useRouter();
  const searchParams = useSearchParams();

  // Henter URL parameter
  const id = searchParams.get("id");

  // React Hook form
  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting, isSubmitSuccessful, errors },
  } = useForm({
    resolver: zodResolver(uploadFormSchema),
    mode: "onChange",
  });

  // Hvis der er et id i URL køres funktionen fetchYarn
  useEffect(() => {
    if (id) {
      fecthYarn();
    }
  }, [id]);

  //Henter data om produktet, hvis man har trykket redigere, og der er et id i URL'en
  const fecthYarn = async () => {
    const yarnresponse = await fetch(`https://aevgsntdoygowqbnpyil.supabase.co/rest/v1/yarn?id=eq.${id}`, {
      headers: {
        apikey: process.env.NEXT_PUBLIC_API_KEY,
      },
      cache: "no-store",
    });
    const yarn = await yarnresponse.json();

    // Indsætter data for det givne produkt ind i inputsfelterne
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

    // Henter farver ned
    const colorresponse = await fetch(`https://aevgsntdoygowqbnpyil.supabase.co/rest/v1/colors?yarn_id=eq.${id}`, {
      headers: {
        apikey: process.env.NEXT_PUBLIC_API_KEY,
      },
      cache: "no-store",
    });

    const color = await colorresponse.json();
    setColors(color);
  };

  const uploadImages = async (image, folder) => {
    console.log("Billede:", image);
  console.log("Mappe:", folder);
    await fetch(`${process.env.NEXT_PUBLIC_SUPABASE_URL}storage/v1/object/${folder}/${image.name}`, {
      method: "POST",
      headers: {
        apikey: process.env.NEXT_PUBLIC_API_KEY,
        Authorization: `Bearer ${process.env.NEXT_PUBLIC_API_KEY}`,
        "Content-Type": image.type,
      },
      body: image,
    });
  };

  // funktionen der køre når bruger har trykket på tilføj eller gem produkt
  const onSubmit = async (data) => {
    await new Promise((resolve) => setTimeout(resolve, 1000));

    for (const color of uploadedColors) {
      await uploadImages(color.image_full, "yarn_images/yarn_colors/Cashmere_klassik/image_full");

      await uploadImages(color.image_color, "yarn_images/yarn_colors/Cashmere_klassik/image_color");
    }

    // uploader produkt til supabase Yarn
    const responseYarn = await fetch(`https://aevgsntdoygowqbnpyil.supabase.co/rest/v1/yarn${id ? `?id=eq.${id}` : ""}`, {
      method: id ? "PATCH" : "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: process.env.NEXT_PUBLIC_API_KEY,
        Prefer: "return=representation",
      },
      body: JSON.stringify({
        created_at: "2026-11-30 17:56:59.019597+00",
        name: data.name,
        brand: data.brand,
        material: data.material,
        gauge: data.gauge,
        recommended_needles: data.recommended_needles,
        length: data.meter,
        washing_instructions: data.washing_instructions,
        price: data.price,
        description: data.description,
        key: "cashmereKlassik",
      }),
    });

    if (!responseYarn.ok) {
      return;
    }

    const yarn = await responseYarn.json();
    const yarnId = yarn[0].id;

    const colorsToUpload = uploadedColors.map((color) => ({
      yarn_id: yarnId,
      name: color.color,
      number: color.number,
      inventory: color.inventory,
      publish: color.publish,
      image_full: `https://aevgsntdoygowqbnpyil.supabase.co/storage/v1/object/public/yarn_images/yarn_colors/Cashmere_klassik/image_full/${color.image_full.name}`,
      image_color: `https://aevgsntdoygowqbnpyil.supabase.co/storage/v1/object/public/yarn_images/yarn_colors/Cashmere_klassik/image_color/${color.image_color.name}`,
    }));

    await fetch("https://aevgsntdoygowqbnpyil.supabase.co/rest/v1/colors", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: process.env.NEXT_PUBLIC_API_KEY,
      },
      body: JSON.stringify(colorsToUpload),
    });
  };

  return (
    <section>
      <h1>Udfyld formular</h1>

      <form  onSubmit={handleSubmit(onSubmit)}>
        <div className="form_input">
        <div>
        <p>Garnnavn</p>
        <input {...register("name")} placeholder="Garnnavn" type="text" className={errors.name ? "input-error" : ""} />
        {errors.name && <p className="error-text">{errors.name.message}</p>}
        </div>
        <div>
        <p>Garnmærke</p>
        <input {...register("brand")} placeholder="Garnmærke" type="text" name="brand" className={errors.brand ? "input-error" : ""} />
        {errors.brand && <p className="error-text">{errors.brand.message}</p>}
        </div>
        <div>
          <p>Materiale</p>
        <input {...register("material")} placeholder="Materiale" type="text" name="material" className={errors.material ? "input-error" : ""} />
        {errors.material && <p className="error-text">{errors.material.message}</p>}
        </div>
        <div>
          <p>Strikkefasthed</p>
        <input {...register("gauge")} placeholder="Strikkefasthed" type="text" name="gauge" className={errors.gauge ? "input-error" : ""} />
        {errors.gauge && <p className="error-text">{errors.gauge.message}</p>}
        </div>
        <div>
          <p>Anbefaldet pinde</p>
        <input {...register("recommended_needles")} placeholder="Anbefaldet pinde" type="text" name="recommended_needles" className={errors.recommended_needles ? "input-error" : ""} />
        {errors.recommended_needles && <p className="error-text">{errors.recommended_needles.message}</p>}
        </div>
        <div>
        <p>Løbelængde</p>
        <input {...register("meter")} placeholder="Løbelængde" type="text" name="meter" className={errors.meter ? "input-error" : ""} />
        {errors.meter && <p className="error-text">{errors.meter.message}</p>}
        </div>
        <div>
        <p>Vask</p>
        <input {...register("washing_instructions")} placeholder="Vask" type="text" name="washing_instructions" className={errors.washing_instructions ? "input-error" : ""} />
        {errors.washing_instructions && <p className="error-text">{errors.washing_instructions.message}</p>}
        </div>
        <div>
        <p>Pris</p>
        <input {...register("price")} placeholder="Pris" type="number" name="price" className={errors.price ? "input-error" : ""} />
        {errors.price && <p className="error-text">{errors.price.message}</p>}
        </div>
        <div>
        <p>Beskrivelse</p>
        <input {...register("description")} placeholder="Beskrivelse" type="textarea" name="description" className={errors.description ? "input-error" : ""} />
        {errors.description && <p className="error-text">{errors.description.message}</p>}
        </div>
        </div>
        <div className="colorContainer mt-5">
           <CtaButton type="button" cta_button_text="Tilføj farve" onClick={() => setColorFormIsOpen(true)}></CtaButton>

        <div className="colorGrid">
          {colors.map((color, i) => (
            <ProductColorsCard
              key={i}
              color={color}
              product_color_image={color.image_color}
              isUploaded={true}
              setColors={setColors}
            />
          ))}

          {uploadedColors.map((color, i) => (
            <ProductColorsCard
              key={i}
              product_color_image={color.image_color_preview}
              color={color}
              isUploaded={false}
              setUploadedColors={setUploadedColors}
            />
          ))}
        </div>
        </div>

        <button disabled={isSubmitting} type="submit" className="bg-[var(--color-surface-highlight-secondary)] hover:brightness-90 transition-all px-5 py-1 text-white rounded-[6px] shadow cursor-pointer">
          {isSubmitting ? "Tilføjer..." : id ? "Gem produkt" : "Tilføj produkt"}
        </button>
        
      </form>
      {isSubmitSuccessful && (
      <section className="fixed inset-0 z-50 flex justify-center items-center bg-black/70">
          <dialog open className="fixed inset-0 m-auto z-50 bg-white p-10 rounded-lg shadow-xl text-center ">
            <p className="mb-5">Produktet er blevet uploadet!</p>
            <form className="flex gap-4 justify-center" method="dialog">
              <button className="bg-[var(--color-surface-highlight-secondary)] hover:brightness-90 transition-all px-5 py-1 text-white rounded-[6px] shadow cursor-pointer" onClick={() => {reset(); setUploadedColors([]);}}> Upload nyt produkt </button>
              <button className="bg-[var(--color-surface-highlight-secondary)] hover:brightness-90 transition-all px-5 py-1 text-white rounded-[6px] shadow cursor-pointer" onClick={() => router.push("/BackendHome")}>Gå tilbage til produktlisten</button>
            </form>
          </dialog>
        </section>
        )}
      <Link href="/BackendHome" className="font-[family-name:var(--font-inria-serif)] flex gap-4 items-center hover:underline cursor-pointer mt-5"> <HiArrowLongRight />
                      Gå til produktoversigt</Link>
      {colorFormIsOpen && (
        <div className="absolute inset-0 flex justify-center items-center">
          <UploadColor setColorFormIsOpen={setColorFormIsOpen} setUploadedColors={setUploadedColors} />
        </div>
      )}
    </section>
  );
};

export default UploadForm;
