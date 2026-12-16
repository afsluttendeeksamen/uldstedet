"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

import ProductOverviewContainer from "@/components/BackendHome/ProductOverviewContainer";
import Header from "@/components/GlobalComponents/Header/Header";

export default function ProductSite() {
  const router = useRouter();

  useEffect(() => {
    const checkSession = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session) {
        router.push("/LogIn");
        return;
      }

      console.log("Logget ind som:", session.user.email);
    };

    checkSession();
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
