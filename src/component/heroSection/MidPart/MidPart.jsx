import React from "react";

const MidPart = ({ setPage, cartItems = [] }) => {
  return (
    <div className="align-center justify-center text-center py-20">
      <div>
        <p className="text-5xl font-semibold">Simple, Transparent Pricing</p>
        <br />
        <h6 className="text-gray-600 mb-4">
          Choose the plan that fits your needs. Upgrade or downgrade anytime.
        </h6>
      </div>

      <div className="flex items-center justify-center gap-2">
        <button
          onClick={() => setPage("home")}
          className="btn btn-primary font-bold rounded-2xl"
        >
          Product
        </button>
        <button
          onClick={() => setPage("cart")}
          className="btn btn-outline rounded-2xl font-bold"
        >
          Cart {cartItems.length > 0 && `(${cartItems.length})`}
        </button>
      </div>
    </div>
  );
};

export default MidPart;
