import Header from "@/components/GlobalComponents/Header/Header";
import UploadForm from "@/components/BackendForm/UploadForm";
export default async function BakendForm() {
  return (
    <div>
      <Header middel_text={"MedarbejderPortal"} backend={true} />
      <UploadForm />
    </div>
  );
}
