"use client";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { RiImageAddLine } from "react-icons/ri";
import { useState } from "react";
import Image from "next/image";
import { IoCloseOutline } from "react-icons/io5";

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
        <div className="bg-[var(--color-card-bg)] p-4 w-[80%] text-center cursor-pointer hover:shadow-md hover:shadow-black/50">
          <label htmlFor="image_full">
            {imageFull ? (
              <>
                <div className="relative">
                  <Image src={URL.createObjectURL(imageFull)} alt="Preview" className="w-20 h-20 object-cover mx-auto" width={40} height={40} />
                  <button
                    className="w-5 h-5 mx-auto absolute top-0 right-0 z-10 cursor-pointer"
                    type="button"
                    onClick={() => {
                      setImageFull(null);
                    }}
                  >
                    <IoCloseOutline />
                  </button>
                </div>
                {imageFull.name}
              </>
            ) : (
              <>
                <div className="cursor-pointer">
                  <RiImageAddLine className="w-20 h-20 mx-auto" /> Vælg billede
                </div>
              </>
            )}
          </label>
        </div>
        <input
          {...register("image_full", {
            onChange: (e) => {
              setImageFull(e.target.files[0]);
            },
          })}
          type="file"
          accept="image/*"
          id="image_full"
          name="image_full"
          hidden
        />
        {errors.image_full && <p>{errors.image_full.message}</p>}

        <h3>Farvebillede</h3>
        <div className="bg-[var(--color-card-bg)] p-4 w-[80%] text-center cursor-pointer hover:shadow-md hover:shadow-black/50">
          <label htmlFor="image_color">
            {imageColor ? (
              <>
                <div className="relative">
                  <Image src={URL.createObjectURL(imageColor)} alt="Preview" className="w-20 h-20 object-cover mx-auto" width={40} height={40} />
                  <button className="w-5 h-5 mx-auto absolute top-0 right-0 z-10 cursor-pointer" onClick={() => setImageColor(null)}>
                    <IoCloseOutline />
                  </button>
                </div>
                {imageColor.name}
              </>
            ) : (
              <>
                <div className="cursor-pointer">
                  <RiImageAddLine className="w-20 h-20 mx-auto" /> Vælg billede
                </div>
              </>
            )}
          </label>
        </div>
        <input {...register("image_color", { onChange: (e) => setImageColor(e.target.files[0]) })} type="file" accept="image/*" name="image_color" id="image_color" hidden />
        {errors.image_color && <p>{errors.image_color.message}</p>}
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Uploader..." : "Upload farve"}
        </button>
      </form>
    </section>
  );
};

export default UploadColor;
