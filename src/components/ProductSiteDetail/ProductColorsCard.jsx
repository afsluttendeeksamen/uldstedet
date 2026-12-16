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
  <div className="grid">
    {firstpath !== "ProductSiteDetail" && (
      <button
        onClick={() => handleClick(color)}
        type="button"
  className="col-start-1 row-start-1 justify-self-end self-start z-10 bg-white rounded-full w-5 h-5 flex items-center justify-center shadow-md text-gray-700 hover:scale-110 transition-transform duration-200 cursor-pointer"
      >
        X
      </button>
    )}

    {firstpath === "ProductSiteDetail" &&
      publishDate >= startDate &&
      publishDate <= endDate &&
      !(color.inventory === 0 && color.expected_inventory > 0) && (
<p className="col-start-1 row-start-1 justify-self-end self-start z-10 bg-white rounded-full px-1.5 py-0.5 text-xs shadow-md text-gray-700 hover:scale-110 transition-transform duration-200 cursor-pointer translate-x-1 -translate-y-1">Ny</p>
      )}

    {firstpath === "ProductSiteDetail" &&
      color.inventory === 0 &&
      color.expected_inventory > 0 && (
        <p className="col-start-1 row-start-1 justify-self-end self-start z-10 bg-white rounded-full px-1.5 py-0.5 text-xs shadow-md text-gray-700 hover:scale-110 transition-transform duration-200 cursor-pointer translate-x-1 -translate-y-1">Forudbestil</p>
      )}

    <button
      className="col-start-1 row-start-1 cursor-pointer"
      onClick={() => {
        setSeletedColor(color.number);
        setQuantity(1);
      }}
    >
      <div
        className={`relative rounded-full overflow-hidden ${
          firstpath === "ProductSiteDetail" && color.inventory === 0
            ? "after:content-[''] after:absolute after:top-1/2 after:left-0 after:w-full after:h-[2px] after:bg-gray-500 after:-rotate-45"
            : ""
        }`}
      >
        <Image
          className={`${color.inventory === 0 ? "opacity-25" : ""} rounded-full`}
          src={product_color_image}
          width={50}
          height={50}
          alt={`${color.number} ${color.name}`}
        />
      </div>
    </button>
  </div>

  <p>{color.number}</p>
</div>
  );
};

export default ProductColorsCard;
