"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/GlobalComponents/Header/Header";
import CtaButton from "@/components/GlobalComponents/CtaButton";

export default function LogIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const router = useRouter();

  // Når bruger trykker login køre funktionen handleLogin
  const handleLogin = async (e) => {
    e.preventDefault();

    // Forspørgelse til supabase.auth
    const response = await fetch(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/auth/v1/token?grant_type=password`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
      },
      body: JSON.stringify({
        email,
        password,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("Login fejlede:", data);
      return;
    }

    if (response.ok) {
      sessionStorage.setItem("logInToken", data.access_token);
      router.push("/BackendHome");
    }
  };

  return (
    <section>
      <Header middel_text={"MedarbejderPortal"} backend={true} />
      <div className="flex flex-col justify-center items-center">
        <h1>Admin Login</h1>

        <form className="form_admin" onSubmit={handleLogin}>
          <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />

          <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />

          <CtaButton cta_button_text={"Log ind"} type="submit"></CtaButton>
        </form>
      </div>
    </section>
  );
}
