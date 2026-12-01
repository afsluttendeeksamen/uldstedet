import Image from "next/image";
import Link from "next/link";

const Logo = () => {
  return (
    <div>
      <Link href="/">
        <Image src="/assets/Logo.png" width={50} height={50} alt="Logo" />
      </Link>
    </div>
  );
};

export default Logo;
