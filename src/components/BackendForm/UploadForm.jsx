import Image from "next/image";
import Link from "next/link";
import {z} from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

const uploadFormSchema = z.object({
  name: z.string().min(1,"Navn er pålrævet"),
  brand: z.string().min(1,"Mærke er pålrævet"),
  material: z.string().min(1,"Materiale er pålrævet"),
  gauge: z.string().min(1,"Strikkefasthed er pålrævet"),
  recommended_needles: z.string().min(1,"Anbefaldet pinde er pålrævet"),
  length: z.string().min(1,"Løbelængde er pålrævet"),
  washing_instructions: z.string().min(1,"Vask er pålrævet"),
  price: z.number().min(1,"Pris er pålrævet"),
  description: z.string().min(1,"Beskrivelse er pålrævet"),
});

const UploadForm = () => {
    return ( 
        <section>
            <h1>Udfyld formular</h1>
            <Image/>
            <form>
                <input
                 placeholder="Garnnavn"
                 type="text"
                 name="name"
                />
                  <input
                 placeholder="Garnmærke"
                 type="text"
                 name="brand"
                />
                  <input
                 placeholder="Materiale"
                 type="text"
                 name="material"
                />
                  <input
                 placeholder="Strikkefasthed"
                 type="text"
                 name="gauge"
                />
                  <input
                 placeholder="Anbefaldet pinde"
                 type="text"
                 name="recommended_needles"
                />
                  <input
                 placeholder="Løbelængde"
                  type="text"
                  name="length"
                />
                  <input
                 placeholder="Vask"
                  type="text"
                  name="washing_instructions"
                />
                  
                <button>Vælg farve</button>
                  <input
                 placeholder="Pris"
                 type="number"
                 name="price"
                />
                  <input
                 placeholder="Beskrivelse"
                 type="text"
                  name="description"
                />
                <button type="submit">Gem</button>
            </form>
            <Link href="/BackendHome">Gå tilbage til produktlisten</Link>

        </section>
     );
}
 
export default UploadForm;