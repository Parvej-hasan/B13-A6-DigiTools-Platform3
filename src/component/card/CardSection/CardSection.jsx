import React from "react";
import Card from "../Card";
import { GiNotebook } from "react-icons/gi";
import { RiLayoutGridFill } from "react-icons/ri";
import { MdOutlinePhotoCamera } from "react-icons/md";

const cards = [
  {
    icon: <GiNotebook className="text-yellow-500 text-3xl" />,
    badge: "Best Seller",
    badgeColor: "badge-warning",
    title: "AI Writing Pro",
    description:
      "Generate high-quality content, blogs, and marketing copy in seconds with advanced AI.",
    price: "$29",
    priceType: "Mo",
    features: [
      "Unlimited AI generations",
      "50+ writing templates",
      "Grammar checker",
    ],
  },
  {
    icon: <RiLayoutGridFill className="text-purple-500 text-3xl" />,
    badge: "Popular",
    badgeColor: "badge-info",
    title: "Design Templates Pack",
    description:
      "2000+ premium templates for social media, presentations, and marketing materials.",
    price: "$49",
    priceType: "One-Time",
    features: ["2000+ templates", "Monthly updates", "Commercial license"],
  },
  {
    icon: <MdOutlinePhotoCamera className="text-green-500 text-3xl" />,
    badge: "New",
    badgeColor: "badge-success",
    title: "Automation Toolkits",
    description:
      "Access millions of royalty-free photos, videos, and graphics for your projects.",
    price: "$19",
    priceType: "Mo",
    features: ["10M+ assets", "Commercial use", "No attribution"],
  },
  {
    icon: <GiNotebook className="text-purple-500 text-3xl" />,
    badge: "Popular",
    badgeColor: "badge-error",
    title: "Resume Builder Pro",
    description:
      "Automate repetitive tasks and streamline your workflow with powerful tools.",
    price: "$79",
    priceType: "Mo",
    features: ["50+ automations", "API access", "Custom workflows"],
  },
  {
    icon: <RiLayoutGridFill className="text-green-400 text-3xl" />,
    badge: "New",
    badgeColor: "badge-info",
    title: "Social Media Content Kit",
    description:
      "Create professional resumes and cover letters that land interviews.",
    price: "$15",
    priceType: "One-Time",
    features: ["100+ templates", "ATS optimization", "Export to PDF"],
  },
  {
    icon: <MdOutlinePhotoCamera className="text-orange-400 text-3xl" />,
    badge: "Best Seller",
    badgeColor: "badge-success",
    title: "Video Editing Suite",
    description:
      "Complete toolkit for creating engaging social media content across all platforms.",
    price: "$39",
    priceType: "Mo",
    features: ["5000+ assets", "Scheduler included", "Analytics dashboard"],
  },
];

const CardSection = ({ addToCart, cartItems }) => {
  return (
    <div className="py-16 px-10 text-center">
      <h2 className="text-4xl font-bold">Premium Digital Tools</h2>
      <p className="text-gray-500 text-sm mt-2">
        Choose from our curated collection of premium digital products designed
        to boost your productivity and creativity.
      </p>

      <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-8 mt-12">
        {cards.map((card, index) => (
          <Card
            key={index}
            {...card}
            addToCart={addToCart}
            cartItems={cartItems}
          />
        ))}
      </div>
    </div>
  );
};

export default CardSection;
