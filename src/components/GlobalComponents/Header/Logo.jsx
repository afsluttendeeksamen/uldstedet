import Image from "next/image";
import Link from "next/link";

const Logo = () => {
  return (
    <div className="flex justify-center items-center">
      <Link href="/">
        <Image src="/assets/Logo.png" width={353} height={72} alt="Logo" />
      </Link>
    </div>
  );
};

export default Logo;
