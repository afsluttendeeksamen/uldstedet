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
    <section className="fixed inset-0 z-10 flex justify-center items-center bg-black/70">
      <div className="bg-white shadow-md shadow-black/50  p-8 w-[80%] z-10">
      <button className="block ml-auto text-xl transition-transform duration-200 hover:scale-110" onClick={() => {setColorFormIsOpen(false);reset();}}>X</button>
      <h1>Upload farve</h1>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="form_input">
        <div>
        <p>Farvenavn</p>
        <input {...register("color")} placeholder="Farvenavn" type="text" name="color" className={errors.color ? "input-error" : ""}/>
        {errors.color && <p className="error-text">{errors.color.message}</p>}
        </div>
        <div>
        <p>Farvekode</p>
        <input {...register("number")} placeholder="Farvekode" type="number" name="number" className={errors.number ? "input-error" : ""} />
        {errors.number && <p className="error-text">{errors.number.message}</p>}
        </div>
        <div>
        <p>Lagerbeholdning</p>
        <input {...register("inventory")} placeholder="Lagerbeholdning" type="number" name="inventory" className={errors.inventory ? "input-error" : ""} />
        {errors.inventory && <p className="error-text">{errors.inventory.message}</p>}
        </div>
        <div>
        <p>Publiser</p>
        <input {...register("publish")} placeholder="Publiser" type="date" name="publish" className={errors.publish ? "input-error" : ""} />
        {errors.publish && <p className="error-text">{errors.publish.message}</p>}
        </div>
        <div>
        <p>Forventet lager</p>
        <input {...register("expected_inventory")} placeholder="Forventet lager" type="number" name="expected_inventory" className={errors.expected_inventory ? "input-error" : ""} />
        </div>
        <div>
        <p>Forventet leveringsdato</p>
        <input {...register("expected_inventory_date")} placeholder="Forventet leveringsdato" type="date" name="expected_inventory_date" className={errors.expected_inventory_date ? "input-error" : ""} />
        </div>

        <div>
        <h3>Produktbillede</h3>
        <ImageUpload stateFunction={setImageFull} register={register} error={errors.image_full} error_message={errors.image_full?.message} stateVariable={imageFull} htmlFor="image_full" id="image_full" />
        </div>
        <div>
        <h3>Farvebillede</h3>
        <ImageUpload stateFunction={setImageColor} register={register} error={errors.image_color} error_message={errors.image_color?.message} stateVariable={imageColor} htmlFor="image_color" id="image_color" />
        </div>
        </div>
        <button type="submit" disabled={isSubmitting} className="bg-[var(--color-surface-highlight-secondary)] hover:brightness-90 transition-all px-5 py-1 text-white rounded-[6px] shadow cursor-pointer mt-5">
          {isSubmitting ? "Uploader..." : "Upload farve"}
        </button>
      </form>
      </div>
    </section>
  );
};

export default UploadColor;
