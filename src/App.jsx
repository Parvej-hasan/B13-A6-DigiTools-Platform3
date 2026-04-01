import { useState } from "react";
import "./App.css";
import toast, { Toaster } from "react-hot-toast";

import CardSection from "./component/card/CardSection/CardSection";
import Footer1 from "./component/footer/footer1";
import Banner from "./component/heroSection/Banner";
import Line from "./component/heroSection/line";
import MidPart from "./component/heroSection/MidPart/MidPart";
import Navber from "./component/Navber/Navber";

import Step from "./component/stepSection/Step";
import CartPage from "./component/cardePage/CardPage";
import Price from "./component/price/Price";
import Footer2 from "./component/footer/footer2/Footer2";


function App() {
  const [cartItems, setCartItems] = useState([]);
  const [page, setPage] = useState("home");

  const addToCart = (card) => {
    const isExist = cartItems.some((item) => item.title === card.title);
    if (!isExist) {
      setCartItems([...cartItems, card]);
      toast.success(`${card.title} added to cart!`);
    } else toast.error(`${card.title} is already in the cart!`);
  };

  return (
    <>
      <Navber setPage={setPage} cartItems={cartItems} />
      <Toaster />

      {page === "home" ? (
        <>
          <Banner />
          <Line />

          <MidPart setPage={setPage} cartItems={cartItems} />

          <CardSection addToCart={addToCart} cartItems={cartItems} />
          <Step />
          <Price addToCart={addToCart} cartItems={cartItems} />
          <Footer1 />
          <Footer2/>
        </>
      ) : (
        <CartPage
          cartItems={cartItems}
          setCartItems={setCartItems}
          setPage={setPage}
        />
      )}
    </>
  );
}

export default App;
