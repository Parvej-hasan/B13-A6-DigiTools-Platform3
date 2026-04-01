import React from "react";
import { VscRecord } from "react-icons/vsc";
import { CiPlay1 } from "react-icons/ci";
import bannerImg from "./../../assets/banner.png";

const Banner = () => {
  return (
    <div className="flex flex-col-reverse md:flex-row items-center justify-between px-10 py-16 gap-10">
      <div className="text-center md:text-left">
        <h2 className="inline-flex items-center gap-1 text-[#4f39f6] rounded-xl bg-[#E1E7FF] px-3 py-1 text-sm mb-4">
          <VscRecord />
          New: AI-Powered Tools Available
        </h2>

        <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
          Supercharge Your
          <br />
          Digital Workflow
        </h1>

        <p className="text-gray-600 mt-4">
          Access premium AI tools, design assets, templates, and productivity
          <br />
          software—all in one place. Start creating faster today.
          <br />
          Explore Products
        </p>

        <div className="flex gap-2 mt-6 justify-center md:justify-start">
          <button className="bg-[#4f39f6] text-white px-4 py-2 rounded-md hover:bg-[#3a27c5]">
            Explore Products
          </button>

          <button className="flex items-center gap-2 border border-[#4f39f6] text-[#4f39f6] px-4 py-2 rounded-md hover:bg-[#E1E7FF]">
            <CiPlay1 />
            Watch Demo
          </button>
        </div>
      </div>

      <div className="w-full md:w-1/2">
        <img src={bannerImg} alt="banner" className="w-full max-w-md" />
      </div>
    </div>
  );
};

export default Banner;
