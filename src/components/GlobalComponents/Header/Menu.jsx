"use client";
import { useState } from "react";
import Link from "next/link";
import Logo from "./Logo";
import { IoCloseOutline } from "react-icons/io5";


const Menu = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
    
      {/* Desktop menu */}
      <nav className="hidden md:block">
        <ul className="flex justify-between items-center p-2 text-[length:var(--step-h3)]">
          <li><Link href="/ProductSite" className="hover:underline">Garn</Link></li>
          <li><Link href="/" className="hover:underline">Strikketilbehør</Link></li>
          <li><Link href="/" className="hover:underline">Bøger</Link></li>
          <li><Link href="/" className="hover:underline">Opskrifter og kits</Link></li>
          <li><Link href="/" className="hover:underline">Gavekort</Link></li>
          <li><Link href="/" className="hover:underline">Om os</Link></li>
        </ul>
      </nav>

      {/* Mobil: Åbn menu */}
      <button
        onClick={() => setOpen(!open)}
        className="flex flex-col gap-1 md:hidden"
      >
        <span className="w-6 h-[2px] bg-black"></span>
        <span className="w-6 h-[2px] bg-black"></span>
        <span className="w-6 h-[2px] bg-black"></span>
      </button>

      {/* Mobil: Burgermenu */}
      {open && (
        <div className="fixed inset-0 z-50 flex flex-col bg-[var(--color-card-bg)] md:hidden">

          {/* Logo og luk-knap */}
          <div className="relative flex justify-center items-center py-6">
            <Logo />

            <button
              onClick={() => setOpen(false)}
              className="absolute right-6 text-3xl font-light"
            >
               <IoCloseOutline />
            </button>
          </div>

          {/* Menupunkter */}
          <nav className="flex flex-1 items-center justify-center">
            <ul className="flex flex-col items-center gap-8 text-2xl">
              <li><Link href="/ProductSite" onClick={() => setOpen(false)}>Garn</Link></li>
              <li><Link href="/" onClick={() => setOpen(false)}>Strikketilbehør</Link></li>
              <li><Link href="/" onClick={() => setOpen(false)}>Bøger</Link></li>
              <li><Link href="/" onClick={() => setOpen(false)}>Opskrifter og kits</Link></li>
              <li><Link href="/" onClick={() => setOpen(false)}>Gavekort</Link></li>
              <li><Link href="/" onClick={() => setOpen(false)}>Om os</Link></li>
            </ul>
          </nav>

          {/* Bund */}
          <div className="pb-10 text-center text-sm">
            Garn, inspiration og kreativitet
          </div>

        </div>
      )}
    </>
  );
};

export default Menu;
