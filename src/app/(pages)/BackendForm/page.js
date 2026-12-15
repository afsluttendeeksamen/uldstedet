import Header from "@/components/GlobalComponents/Header/Header";
import UploadForm from "@/components/BackendForm/UploadForm";
import { Suspense } from "react";

export default async function BakendForm() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header middel_text={"MedarbejderPortal"} backend={true} />
      <main className="flex-1 flex justify-center">
        <Suspense>
          <UploadForm />
        </Suspense>
      </main>
    </div>
  );
}
