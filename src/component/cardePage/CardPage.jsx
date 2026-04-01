import React from "react";
import toast, { Toaster } from "react-hot-toast";

const CartPage = ({ cartItems = [], setCartItems, setPage }) => {
  const removeItem = (title) => {
    setCartItems(cartItems.filter((item) => item.title !== title));
    toast.error(`${title} removed from cart!`);
  };

  const total = cartItems.reduce((sum, item) => {
    const priceNumber = parseInt(item.price?.replace("$", "")) || 0;
    return sum + priceNumber;
  }, 0);

  return (
    <div className="py-16 px-6 md:px-20 text-center">
      <h1 className="text-4xl font-bold">Premium Digital Tools</h1>
      <p className="text-gray-500 text-sm mt-2">
        Choose from our curated collection of premium digital products designed
        to boost your productivity and creativity.
      </p>

      <div className="flex items-center justify-center gap-2 mt-6">
        <button
          onClick={() => setPage("home")}
          className="btn btn-outline rounded-2xl font-bold"
        >
          Products
        </button>
        <button className="btn btn-primary rounded-2xl font-bold">
          Cart ({cartItems.length})
        </button>
      </div>

      <div className="max-w-3xl mx-auto mt-10 border rounded-2xl p-8 text-left shadow-sm">
        <h2 className="text-xl font-bold mb-4">Your Cart</h2>

        {cartItems.length === 0 ? (
          <p className="text-gray-500 text-center py-8">Cart is empty!</p>
        ) : (
          <>
            {cartItems.map((item, index) => (
              <div
                key={index}
                className="flex items-center justify-between border-b py-4"
              >
                <div className="flex items-center gap-4">
                  <div className="text-2xl">{item.icon}</div>
                  <div>
                    <p className="font-bold">{item.title}</p>
                    <p className="text-gray-500 text-sm">{item.price}</p>
                  </div>
                </div>
                <button
                  className="text-red-500 font-bold hover:underline"
                  onClick={() => removeItem(item.title)}
                >
                  Remove
                </button>
              </div>
            ))}

            <div className="flex justify-between mt-6 font-bold text-lg border-t pt-4">
              <span>Total</span>
              <span>${total}</span>
            </div>

            <button className="btn btn-primary w-full mt-6 rounded-full">
              Proceed To Checkout
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default CartPage;
