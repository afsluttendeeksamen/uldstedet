"use client"
import Image from "next/image";
import { usePathname } from "next/navigation";



const ProductColorsCard = ({ setSeletedColor, setQuantity, color, product_color_image, isUploaded, setUploadedColors, setColors }) => {
  const pathname = usePathname();
  const firstpath = pathname.split("/")[1]
  const endDate = new Date();
  const startDate = new Date();
  startDate.setDate(startDate.getDate()-10);
  const publishDate = new Date(color.publish);

const handleClick = async (color) => {
  if (isUploaded) {
    const colorresponse = await fetch(
      `https://aevgsntdoygowqbnpyil.supabase.co/rest/v1/colors?number=eq.${color.number}`,
      {
        method:"DELETE",
        headers: {
          apikey: process.env.NEXT_PUBLIC_API_KEY,
        },
        cache: "no-store",
      }
    );
    setColors((prev) =>
    prev.filter((item) => item.number !== color.number));
  }

  else {
    setUploadedColors((prev) =>
      prev.filter((item) => item.number !== color.number)
    );
  }
};
  
  console.log(firstpath)
  return (
    <div className="flex flex-col items-center">
      <div>
        {firstpath !== "ProductSiteDetail" &&(
        <button onClick={() => handleClick(color)}>X</button>
        )}
         {firstpath === "ProductSiteDetail" &&
        publishDate >= startDate &&
        publishDate <= endDate && (
    <p>Ny</p>
  )}
        
      <button
        className="cursor-pointer"
        onClick={() => {
          setSeletedColor(color.number);
          setQuantity(1);
        }}
      >
        <Image className="rounded-full" src={product_color_image} width={50} height={50} alt={`${color.number} ${color.name}`} />
      </button>
      </div>

      <p>{color.number}</p>
    </div>
  );
};

export default ProductColorsCard;
