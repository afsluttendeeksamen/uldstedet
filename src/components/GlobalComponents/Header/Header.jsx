import Banner from "./Banner";
import Basket from "./Basket";
import Logo from "./Logo";
import Menu from "./Menu";
import Search from "./Search";
import BurgerMenu from "./Burgermenu";

const Header = () => {
  return (
  <div>
      <Banner />

      <div className="container px-8 py-4">

        {/* Logo */}
        <div className="flex justify-center md:hidden">
          <Logo />
        </div>

        {/* Mobil */}
        <div className="flex justify-between items-center mt-4 md:hidden">
          <BurgerMenu />
          <div className="flex items-center gap-6">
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

          <div className="flex justify-end items-center gap-4">
            <Search />
            <Basket />
          </div>
        </div>
      </div>
      <div className="hidden md:block">
        <Menu />
      </div>
    </div>
  );
};

export default Header;
