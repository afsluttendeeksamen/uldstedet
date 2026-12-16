"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import Header from "@/components/GlobalComponents/Header/Header";
import CtaButton from "@/components/GlobalComponents/CtaButton";

export default function LogIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      console.error(error.message);
      return;
    }

    console.log("Login lykkedes:", data);

    router.push("/BackendHome");
  };

  return (
    <section>
      <Header middel_text={"MedarbejderPortal"} backend={true} />
      <div className="flex flex-col justify-center items-center">
        <h1>Admin Login</h1>

        <form className="form_admin" onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <CtaButton cta_button_text={"Log ind"} type="submit"></CtaButton>
        </form>
      </div>
    </section>
  );
}
