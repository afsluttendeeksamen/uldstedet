import NewsCard from "./NewsCard";

const NewsContainer = async () => {
  const yarnResponse = await fetch("https://aevgsntdoygowqbnpyil.supabase.co/rest/v1/yarn?select=*&order=created_at.desc&limit=6", {
    headers: {
      apikey: process.env.NEXT_PUBLIC_API_KEY,
    },
  });

  const colorResponse = await fetch("https://aevgsntdoygowqbnpyil.supabase.co/rest/v1/colors?select=*", {
    headers: {
      apikey: process.env.NEXT_PUBLIC_API_KEY,
    },
    cache: "no-store",
  });

  const products = await yarnResponse.json();
  const colors = await colorResponse.json();

  return <NewsCard products={products} colors={colors} />;
};

export default NewsContainer;
