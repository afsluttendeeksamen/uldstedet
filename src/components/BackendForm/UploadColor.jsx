"use client";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import ImageUpload from "./ImageUpload";

const uploadFormSchema = z.object({
  color: z.string().min(1, "Navn er påkrævet"),
  number: z.string().min(1, "Farvekode er påkrævet"),
  inventory: z.string().min(1, "Lager er påkrævet"),
  status: z.string().min(1, "Status er påkrævet"),
  publish: z.string().min(1, "Publish er påkrævet"),
  image_full: z.any().refine((files) => files?.length > 0, "Billede er påkrævet"),
  image_color: z.any().refine((files) => files?.length > 0, "Billede er påkrævet"),
});

const UploadColor = ({ setColorFormIsOpen, setUploadedColors }) => {
  const [imageFull, setImageFull] = useState(null);
  const [imageColor, setImageColor] = useState(null);

  console.log("imageFull:", imageFull);

  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting, isSubmitSuccessful, errors },
  } = useForm({
    resolver: zodResolver(uploadFormSchema),
    mode: "onChange",
  });

  const onSubmit = async (data) => {
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const newColor = {
      ...data,
      image_full: imageFull,
      image_color: imageColor,
      image_color_preview: URL.createObjectURL(imageColor),
    };
    setUploadedColors((previousColors) => [...previousColors, newColor]);

    // Uploader image_full billde til supabase storage
    const response = await fetch(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/yarn_images/yarn_colors/Cashmere_klassik/image_full/${imageFull.name}`, {
      method: "POST",
      headers: {
        apikey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
        "Content-Type": imageFull.type,
      },
      body: imageFull,
    });

    // Uploader image_color billede til supabase storage
    await fetch(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/yarn_images/yarn_colors/Cashmere_klassik/image_color/${imageColor.name}`, {
      method: "POST",
      headers: {
        apikey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
        Authorization: `Bearer ${process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY}`,
        "Content-Type": imageColor.type,
      },
      body: imageColor,
    });

    // Post data til API'et
    await fetch("https://aevgsntdoygowqbnpyil.supabase.co/rest/v1/cashmereKlassik", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
      },
      body: JSON.stringify({
        name: data.color,
        number: data.number,
        inventory: data.inventory,
        status: true,
        publish: data.publish,
        expected_inventory: data.expected_inventory || null,
        expected_inventory_date: data.expected_inventory_date || null,
        image_full: `https://aevgsntdoygowqbnpyil.supabase.co/storage/v1/object/public/yarn_images/yarn_colors/Cashmere_klassik/image_full/${imageFull.name}`,
        image_color: `https://aevgsntdoygowqbnpyil.supabase.co/storage/v1/object/public/yarn_images/yarn_colors/Cashmere_klassik/image_color/${imageColor.name}`,
      }),
    });

    reset();

    // Lukker farveformularen efter 1 sekund
    setTimeout(() => {
      setColorFormIsOpen(false);
    }, 1000);
  };

  return (
    <section className="bg-white shadow-md shadow-black/50  p-8 w-[80%] z-10 form_input">
      <h1>Upload farve</h1>
      <form onSubmit={handleSubmit(onSubmit)}>
        <input {...register("color")} placeholder="Farvenavn" type="text" name="color" />
        {errors.color && <p className="error-text">{errors.color.message}</p>}
        <input {...register("number")} placeholder="Farvekode" type="number" name="number" />
        {errors.number && <p className="error-text">{errors.number.message}</p>}
        <input {...register("inventory")} placeholder="Lager" type="number" name="inventory" />
        {errors.inventory && <p className="error-text">{errors.inventory.message}</p>}
        <input {...register("status")} placeholder="Status" type="number" name="status" />
        {errors.status && <p className="error-text">{errors.status.message}</p>}
        <input {...register("publish")} placeholder="Publish" type="date" name="publish" />
        {errors.publish && <p className="error-text">{errors.publish.message}</p>}
        <input {...register("expected_inventory")} placeholder="Forventet lager" type="number" name="expected_inventory" />
        <input {...register("expected_inventory_date")} placeholder="Forventet leveringsdato" type="date" name="expected_inventory_date" />

        <h3>Produktbillede</h3>
        <ImageUpload setImageFull={setImageFull} register={register} error={errors.image_full} error_message={errors.image_full?.message} imageFull={imageFull} htmlFor="image_full" id="image_full" />
        <h3>Farvebillede</h3>
        <ImageUpload setImageFull={setImageColor} register={register} error={errors.image_color} error_message={errors.image_color?.message} imageFull={imageColor} htmlFor="image_color" id="image_color" />

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Uploader..." : "Upload farve"}
        </button>
      </form>
    </section>
  );
};

export default UploadColor;
