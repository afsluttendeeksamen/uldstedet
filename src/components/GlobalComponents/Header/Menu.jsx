import Link from "next/link";

const Menu = () => {
  return (
    <nav>
      <ul className="flex justify-between items-center p-2 text-[length:var(--step-h3)]">
        <li>
          <Link href="/ProductSite" className="hover:underline">
            Garn
          </Link>
        </li>
        <li>
          <Link href="/" className="hover:underline">
            Strikketilbehør
          </Link>
        </li>
        <li>
          <Link href="/" className="hover:underline">
            Bøger
          </Link>
        </li>
        <li>
          <Link href="/" className="hover:underline">
            Opskrifter og kits
          </Link>
        </li>
        <li>
          <Link href="/" className="hover:underline">
            Gavekort
          </Link>
        </li>
        <li>
          <Link href="/" className="hover:underline">
            Om os
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Menu;
