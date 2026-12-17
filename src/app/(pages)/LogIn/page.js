import Header from "@/components/GlobalComponents/Header/Header";
import LogInForm from "@/components/LogIn/LogInForm";

export default function LogIn() {
  return (
    <section>
      <Header middel_text={"MedarbejderPortal"} backend={true} />
      <LogInForm />
    </section>
  );
}
