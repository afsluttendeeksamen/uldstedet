import Newsletter from "../Footer/Newsletter";
import Image from "next/image";
import { FaFacebook } from "react-icons/fa6";
import { FaSquareInstagram } from "react-icons/fa6";
import Link from "next/link";

const Footer = () => {
  return (
    <footer>
      <section>
        <h3>Kundeservice</h3>
        <p>
          Fortrolighed <br />
          Fragt og levering <br />
          Betingelser og vilkår <br /> Returneringsformular <br />
          Strikkefeer
        </p>
        <p>
          Uldstedet
          <br />
          CVR: 12533934
          <br />
          webshop@uldstedet.dk <br />
          +45 45 88 10 88 <br />
          Vendersgade 3, 1363 <br />
          Køvenhavn K
        </p>
        <Link href="/LogIn">
          <p>Medarbejderportal</p>
        </Link>
        <h3>Åbningstider</h3>
        <p>
          Man - Fre: 10 - 18 <br />
          Lør: 10 - 16
        </p>
        <FaFacebook />
        <FaSquareInstagram />
        <Newsletter />
        <Image src="/assets/Logo.png" width={50} height={50} alt="Logo" />
      </section>
    </footer>
  );
};

export default Footer;
