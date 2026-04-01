import React from "react";
import { FaCheck } from "react-icons/fa";

const Card = ({
  icon,
  title,
  description,
  price,
  priceType,
  features = [],
  badge,
  badgeColor,
  addToCart,
  cartItems = [],
}) => {
  const isAdded = cartItems.some((item) => item.title === title);

  return (
    <div className="card bg-base-100 shadow-md border border-gray-200 relative">
      {badge && (
        <span className={`absolute top-3 right-3 badge badge-xs ${badgeColor}`}>
          {badge}
        </span>
      )}
      <div className="card-body">
        <div className="text-3xl mb-2">{icon}</div>
        <h2 className="text-xl font-bold">{title}</h2>
        <p className="text-[#627382] text-xs mt-1">{description}</p>

        <div className="mt-3">
          <span className="text-2xl font-bold">{price}</span>
          {priceType && (
            <span className="text-gray-400 text-xs">/{priceType}</span>
          )}
        </div>

        <ul className="mt-4 flex flex-col gap-2 text-xs">
          {features.map((feature, index) => (
            <li key={index} className="flex items-center gap-2">
              <FaCheck className="text-green-500" />
              <span className="text-[#627382]">{feature}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6">
          <button
            className="btn btn-primary rounded-full w-full"
            onClick={() => addToCart({ icon, title, price })}
            disabled={isAdded}
          >
            {isAdded ? "Added " : "Buy Now"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Card;
