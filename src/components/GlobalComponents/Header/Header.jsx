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

      <div className="maxwidth mt-6">

        {/* Logo */}
        <div className="flex justify-center md:hidden">
          <Logo />
        </div>

        {/* Mobil */}
        <div className="flex justify-between items-center md:hidden">
          <BurgerMenu />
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
            <Search />
            <Basket />
          </div>
        </div>
      </div>
      <div className="maxwidth hidden mt-4 mb-6 md:block">
        <Menu />
      </div>
    </div>
  );
};

export default Header;
