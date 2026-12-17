"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import ProductOverviewContainer from "@/components/BackendHome/ProductOverviewContainer";
import Header from "@/components/GlobalComponents/Header/Header";

export default function ProductSite() {
  const router = useRouter();

  useEffect(() => {
    const checkLogIn = async () => {
      const token = sessionStorage.getItem("logInToken");

      if (!token) {
        router.push("/LogIn");
        return;
      }

      const response = await fetch(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/auth/v1/user`, {
        headers: {
          apikey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        sessionStorage.removeItem("logInToken");
        router.push("/LogIn");
        return;
      }
    };

    checkLogIn();
  }, [router]);

  return (
    <>
      <Header middel_text={"MedarbejderPortal"} backend={true} />
      <main className="mb-10">
        <ProductOverviewContainer />
      </main>
    </>
  );
}
