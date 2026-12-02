import NewsCard from "./NewsCard";

const NewsContainer = async () => {
  try {
    const response = await fetch(
      "https://aevgsntdoygowqbnpyil.supabase.co/rest/v1/yarn?select=*&order=created_at.desc&limit=6",
      {
        headers: {
          apikey: process.env.NEXT_PUBLIC_API_KEY,
        },
      }
    );

    const products = await response.json();

    if (!response.ok) {
      console.log("Supabase fejl:", products);
      return <p>Kunne ikke hente produkter.</p>;
    }

    return <NewsCard products={products} />;

  } catch (error) {
    console.log("Fetch fejl:", error);
    return <p>Der skete en fejl.</p>;
  }
};

export default NewsContainer;