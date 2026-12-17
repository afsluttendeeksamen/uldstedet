import Newsletter from "../Footer/Newsletter";
import Image from "next/image";
import { FaFacebook } from "react-icons/fa6";
import { FaSquareInstagram } from "react-icons/fa6";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="p-[2rem] primaryBackground relative pb-8">
      <section className="grid grid-cols-1 min-[900px]:grid-cols-3 maxWidth gap-y-8 min-[900px]:gap-y-0">
        <div className="min-[900]:order-2">
          <Newsletter />
        </div>
        <div>
          <div>
            <h3>Kundeservice</h3>
            <ul className="space-y-1">
              <li>
                <Link href="/" className="hover:underline">
                  Fortrolighed
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:underline">
                  Fragt og levering
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:underline">
                  Betingelser og vilkår
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:underline">
                  Returneringsformular
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:underline">
                  Strikkefeer
                </Link>
              </li>
              <li>
                <Link href="/BackendHome" className="hover:underline">
                  Medarbejderportal
                </Link>
              </li>
            </ul>
          </div>
          <div className="mt-5">
            <ul className="space-y-1">
              <li> Uldstedet</li>
              <li> CVR: 12533934</li>
              <li>webshop@uldstedet.dk</li>
              <li>+45 45 88 10 88</li>
              <li>Vendersgade 3, 1363</li>
              <li>Køvenhavn K</li>
            </ul>
          </div>
        </div>
        <div className="space-y-2">
          <h3>Åbningstider</h3>
          <p>
            Man - Fre: 10 - 18 <br />
            Lør: 10 - 16
          </p>
          <div className="flex gap-3">
            <Link aria-label="Facebook" href="https://www.facebook.com/uldstedet?locale=da_DK">
              <FaFacebook className="h-10 w-10" />
            </Link>
            <Link aria-label="Instagram" href="https://www.instagram.com/uldstedet/">
              <FaSquareInstagram className="h-10 w-10" />
            </Link>
          </div>
        </div>
      </section>
      <Image className="absolute bottom-8 right-8" src="/assets/favicon.png" width={50} height={50} alt="Logo" />
    </footer>
  );
};

export default Footer;
