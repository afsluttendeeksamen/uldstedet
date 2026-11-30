import Image from "next/image";
import Link from "next/link";

const UploadForm = () => {
    return ( 
        <section>
            <h1>Udfyld formular</h1>
            <Image/>
            <form>
                <input
                 placeholder="Garnnavn"
                />
                  <input
                 placeholder="Garnmærke"
                />
                  <input
                 placeholder="Materiale"
                />
                  <input
                 placeholder="Strikkefasthed"
                />
                  <input
                 placeholder="Anbefaldet pinde"
                />
                  <input
                 placeholder="Løbelængde"
                />
                  <input
                 placeholder="Vask"
                />
                  <input
                 placeholder="Garnnavn"
                />
                <button>Vælg farve</button>
                  <input
                 placeholder="Pris"
                />
                  <input
                 placeholder="Beskrivelse"
                />
                <button type="submit">Gem</button>
            </form>
            <Link href="/BackendHome">Gå tilbage til produktlisten</Link>

        </section>
     );
}
 
export default UploadForm;