import { FaCheck } from "react-icons/fa";

const PriceData = [
  {
    title: "Starter",
    description: "Perfect for individuals and small projects.",
    price: "$9",
    priceType: "mo",
    badge: null,
    buttonText: "Get Started",
    features: ["5 Projects", "10GB Storage", "Basic Support", "API Access"],
  },
  {
    title: "Pro",
    description: "Best for growing teams and businesses.",
    price: "$29",
    priceType: "mo",
    badge: "Most Popular",
    buttonText: "Get Started",
    features: [
      "Unlimited Projects",
      "100GB Storage",
      "Priority Support",
      "Advanced Analytics",
    ],
  },
  {
    title: "Enterprise",
    description: "For large scale operations and enterprises.",
    price: "$79",
    priceType: "mo",
    badge: null,
    buttonText: "Contact Us",
    features: [
      "Everything in Pro",
      "1TB Storage",
      "24/7 Support",
      "Custom Integrations",
    ],
  },
];

const Price = ({ addToCart, cartItems }) => {
  return (
    <div className="py-16 px-10 text-center">
      <h2 className="text-4xl font-bold">Simple, Transparent Pricing</h2>
      <p className="text-gray-500 text-sm mt-2">
        Choose the plan that fits your needs. Upgrade or downgrade anytime.
      </p>

      <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-8 mt-12">
        {PriceData.map((card, index) => {
          const isAdded = cartItems?.some((item) => item.title === card.title);

          return (
            <div
              key={index}
              className={`rounded-2xl p-8 relative border ${
                index === 1
                  ? "bg-[#4f39f6] text-white border-[#4f39f6]"
                  : "bg-white text-gray-800 border-gray-200"
              }`}
            >
              {card.badge && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-yellow-400 text-black text-xs font-bold px-3 py-1 rounded-full">
                  {card.badge}
                </span>
              )}

              <h3 className="text-xl font-bold">{card.title}</h3>
              <p
                className={`text-sm mt-1 ${index === 1 ? "text-purple-200" : "text-gray-500"}`}
              >
                {card.description}
              </p>

              <div className="mt-4">
                <span className="text-4xl font-bold">{card.price}</span>
                <span
                  className={`text-sm ${index === 1 ? "text-purple-200" : "text-gray-400"}`}
                >
                  /{card.priceType}
                </span>
              </div>

              <ul className="mt-6 flex flex-col gap-3 text-sm">
                {card.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <FaCheck
                      className={`shrink-0 ${index === 1 ? "text-white" : "text-[#4f39f6]"}`}
                    />
                    <span
                      className={index === 1 ? "text-white" : "text-gray-600"}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                className={`mt-8 w-full py-3 rounded-full font-bold ${
                  index === 1
                    ? "bg-white text-[#4f39f6]"
                    : "bg-[#4f39f6] text-white"
                }`}
                onClick={() =>
                  addToCart({ title: card.title, price: card.price })
                }
                disabled={isAdded}
              >
                {isAdded ? "Added ✓" : card.buttonText}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Price;
