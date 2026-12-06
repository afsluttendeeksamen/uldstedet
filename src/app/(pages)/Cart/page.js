import Header from "@/components/GlobalComponents/Header/Header";
import CartContainer from "@/components/GlobalComponents/CartContainer";

const CartPage = () => {
  return (
    <main>
      <Header left_text={"Fri fragt på ordre over 500 DKK"} middel_text={"1-5 dages levering"} right_text={"Tlf: +45 45 88 10 88"} />
      <CartContainer />
    </main>
  );
};

export default CartPage;
