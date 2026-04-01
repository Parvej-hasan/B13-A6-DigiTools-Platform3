import React from "react";
import { FaUserCircle, FaShoppingCart, FaRocket } from "react-icons/fa";
import stepImg from "./../../assets/user.png";
import packageJson from "./../../assets/package.png";
import rocket from "./../../assets/rocket.png";


const steps = [
  {
    image: <img src={stepImg} alt="User" />,
    number: "01",
    title: "Create Account",
    description: "Sign up for free in seconds. No credit card required to get started.",
  },
  {
    image: <img src={packageJson} alt="Package" />,
    number: "02",
    title: "Choose Products",
    description: "Browse our catalog and select the tools that fit your needs.",
  },
  {
    image: <img src={rocket} alt="Rocket" />,
    number: "03",
    title: "Start Creating",
    description: "Download and start using your premium tools immediately.",
  },
];

const Step = () => {
  return (
    <div className="py-16 px-10 text-center">
   
      <h1 className="text-4xl font-bold">Get Started In 3 Steps</h1>
      <p className="text-gray-500 text-sm mt-2">
        Start using premium digital tools in minutes, not hours.
      </p>

     
      <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-8 mt-12">
        {steps.map((step, index) => (
          <div key={index} className="flex flex-col items-center gap-3 border border-gray-200 rounded-2xl p-8 relative">
            
            
            <span className="absolute top-4 right-4 text-xs font-bold text-[#4f39f6] bg-[#E1E7FF] px-2 py-1 rounded-full">
              {step.number}
            </span>

           
            <div className="p-5 bg-[#F3F0FF] rounded-full">
              {step.image}
            </div>

           
            <h2 className="text-lg font-bold mt-2">{step.title}</h2>
            <p className="text-gray-500 text-sm">{step.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Step;