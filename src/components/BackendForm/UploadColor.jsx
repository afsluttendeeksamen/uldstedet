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

    reset();

    setColorFormIsOpen(false);
  };

  return (
    <section className="bg-white shadow-md shadow-black/50  p-8 w-[80%] z-10 form_input">
      <button onClick={() => {setColorFormIsOpen(false);reset();}}>X</button>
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
        <ImageUpload stateFunction={setImageFull} register={register} error={errors.image_full} error_message={errors.image_full?.message} stateVariable={imageFull} htmlFor="image_full" id="image_full" />
        <h3>Farvebillede</h3>
        <ImageUpload stateFunction={setImageColor} register={register} error={errors.image_color} error_message={errors.image_color?.message} stateVariable={imageColor} htmlFor="image_color" id="image_color" />

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Uploader..." : "Upload farve"}
        </button>
      </form>
    </section>
  );
};

export default UploadColor;
