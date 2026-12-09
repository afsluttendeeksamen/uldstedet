"use client";
import {z} from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";

const uploadFormSchema = z.object({
  color: z.string().min(1,"Navn er pålrævet"),
  number: z.string().min(1,"Farvekode er pålrævet"),
  inventory: z.string().min(1,"Lager er pålrævet"),
  status: z.string().min(1,"Status er pålrævet"),
  publish: z.string().min(1,"Publish er pålrævet"),
  image_full: z.any(),
  image_color: z.any(),
});

const UploadColor = () => {
    const { 
      register, 
      handleSubmit,
      reset,
      formState: { isSubmitting, isSubmitSuccessful }, 
    } = useForm({
        resolver: zodResolver(uploadFormSchema),
        mode: "onChange",
    });

    const onSubmit = async (data) => {
        console.log("Form data:", data.image_full?.[0]?.name);
  await new Promise((resolve) => setTimeout(resolve, 1000));

  const fullFile = data.image_full?.[0];
const colorFile = data.image_color?.[0];
  const response = await fetch(
  `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/yarn_images/yarn_colors/Cashmere_klassik/image_full/${fullFile.name}`,
  {
    method: "POST",
    headers: {
      apikey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
      "Content-Type": fullFile.type,
    },
    body: fullFile,
  }
);

await fetch(
  `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/yarn_images/yarn_colors/Cashmere_klassik/image_color/${colorFile.name}`,
  {
    method: "POST",
    headers: {
      apikey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
      Authorization: `Bearer ${process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY}`,
      "Content-Type": colorFile.type,
    },
    body: colorFile,
  }
);

  await fetch("https://aevgsntdoygowqbnpyil.supabase.co/rest/v1/cashmereKlassik", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    apikey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,

    },
    body: JSON.stringify({
      created_at: "2026-11-30 11:40:55",
      name: data.color,
      number: data.number,
      inventory: data.inventory,
      status: true,
      publish: "2026-11-30 11:40:55",
      expected_inventory: data.expected_inventory || null,
      expected_inventory_date: data.expected_inventory_date || null,
      image_full: `https://aevgsntdoygowqbnpyil.supabase.co/storage/v1/object/public/yarn_images/yarn_colors/Cashmere_klassik/image_full/${fullFile.name}`,
      image_color: `https://aevgsntdoygowqbnpyil.supabase.co/storage/v1/object/public/yarn_images/yarn_colors/Cashmere_klassik/image_color/${colorFile.name}`,
}),
});
reset();

};

    return ( 
        <section>
            <h1>Upload farve</h1>
            <form onSubmit={handleSubmit(onSubmit)}>
                <input
                 {...register("color")}
                placeholder="Farvenavn"
                 type="text"
                 name="color"
                />
                  <input
                   {...register("number")}
                  placeholder="Farvekode"
                 type="number"
                 name="number"
                /> 
                <input
                  {...register("inventory")}
                  placeholder="Lager"
                 type="number"
                 name="inventory"
                />
                 <input
                  {...register("status")}
                  placeholder="Status"
                 type="number"
                 name="status"
                />
                 <input
                  {...register("publish")}
                  placeholder="Publish"
                 type="number"
                 name="publish"
                />
                 <input
                {...register("expected_inventory")}
                  placeholder="Forventet lager"
                 type="number"
                 name="expected_inventory"
                />
                 <input
                  {...register("expected_inventory_date")}
                  placeholder="Forventet leveringsdato"
                 type="number"
                 name="expected_inventory_date"
                />
                <input
                {...register("image_full")}
                type="file"
                accept="image/*"
                name="image_full"
                />
                 <input
                {...register("image_color")}
                type="file"
                accept="image/*"
                name="image_color"
                />

                <button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? "Uploader..." : "Upload farve"}
                </button>
            </form>
        </section>
     );
}
 
export default UploadColor;