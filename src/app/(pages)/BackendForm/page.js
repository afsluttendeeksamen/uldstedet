import Header from "@/components/GlobalComponents/Header/Header";
import UploadForm from "@/components/BackendForm/UploadForm";
import UploadColor from "@/components/BackendForm/UploadColor";
export default async function BakendForm() {
  return (
    <div>
      <Header middel_text={"MedarbejderPortal"} backend={true} />
      <UploadForm />
      <UploadColor />
    </div>
  );
}
