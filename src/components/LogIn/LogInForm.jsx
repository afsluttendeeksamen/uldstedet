"use client";
import { TbExclamationMark } from "react-icons/tb";
import { useState } from "react";
import { useRouter } from "next/navigation";
import CtaButton from "@/components/GlobalComponents/CtaButton";

const LogInForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoginFailed, setIsLoginFailed] = useState(false);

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
      setIsLoginFailed(true);
      return;
    }

    if (response.ok) {
      sessionStorage.setItem("logInToken", data.access_token);
      router.push("/BackendHome");
    }
  };

  return (
    <div className="flex flex-col justify-center items-center">
      <h1>Admin Login</h1>

      <form className="form_admin w-[480px]" onSubmit={handleLogin}>
        {isLoginFailed && (
          <div className="text-center bg-[var(--color-card-bg)] p-4 flex gap-4 mt-5">
            <TbExclamationMark className="text-[#ff8585] bg-[#ff8585]/50 rounded-full w-8 h-8 border border-[#ff8585]" />
            <p>Login mislykkedes. Forkert e-mail eller adgangskode.</p>
          </div>
        )}
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />

        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />

        <CtaButton cta_button_text={"Log ind"} type="submit"></CtaButton>
      </form>
    </div>
  );
};

export default LogInForm;
