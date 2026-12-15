"use client"
import Banner from "./Banner";
import Basket from "./Basket";
import Logo from "./Logo";
import Menu from "./Menu";
import Search from "./Search";
import { HiArrowLongRight } from "react-icons/hi2";
import { useRouter } from "next/navigation";

const Header = ({ left_text, middel_text, right_text, backend = false }) => {
  const router = useRouter();
  
  return (
    <div>
      <Banner left_text={left_text} middel_text={middel_text} right_text={right_text} />

      <div className="maxWidth mt-6">
        {/* Logo */}
        <div className="flex justify-center md:hidden">
          <Logo />
        </div>

        {/* Mobil */}
        <div className="flex justify-between items-center md:hidden">
          <Menu />
          <div className="flex items-center">
            <Search />
            <Basket />
          </div>
        </div>

        {/* Desktop */}
        <div className="hidden md:grid grid-cols-3 items-center">
          <div></div>

          <div className="flex justify-center">
            <Logo />
          </div>

          <div className="flex justify-end items-center gap-2">
            {backend ? (
              <button onClick={() => router.push("/")} className="flex gap-4 items-center hover:underline cursor-pointer">
                <HiArrowLongRight />
                Gå til webshop
              </button>
            ) : (
              <>
                <Search />
                <Basket />
              </>
            )}
          </div>
        </div>
      </div>
      <div className=" maxWidth hidden mt-4 mb-6 md:block">
        {!backend && (
          <div className=" maxWidth hidden mt-4 mb-6 md:block">
            <Menu />
          </div>
        )}
      </div>
    </div>
  );
};

export default Header;
