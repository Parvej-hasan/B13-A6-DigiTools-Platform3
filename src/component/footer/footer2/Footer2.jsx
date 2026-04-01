import React from "react";
import { FaInstagram } from "react-icons/fa";
import { CiTwitter } from "react-icons/ci";
import { CiLinkedin } from "react-icons/ci";

const Footer2 = () => {
  return (
    <div >
    <div className="bg-[#06011c] py-10 px-8 md:px-10 mt-10 flex justify-between  text-[#FFFFFF]">
      <h1 className="text-3xl font-bold">DigiTools</h1>

      <ul>
        <h3 className="font-bold">Product</h3>
        <div className="text-[#FFFFFF] pt-2">
          <li>Features</li>
          <li>Pricing</li>
          <li>Templates</li>
          <li>Integrations</li>
        </div>
      </ul>

      <ul>
        <h6 className="font-bold">Company</h6>
        <div className="text-[#FFFFFF] pt-2">
          <li>About Us</li>
          <li>Careers</li>
          <li>Contact</li>
          <li>Blog</li>
        </div>
      </ul>

      <ul>
        <h6 className="font-bold">Resources</h6>
        <div className="text-[#FFFFFF] pt-2">
          <li>Documentation</li>
          <li>Help Center</li>
          <li>Community</li>
          <li>Contact</li>
        </div>
      </ul>
      <ul>
        <h6 className="font-bold">Social Link</h6>
        <div className="flex space-x-4 pt-2">
          <FaInstagram />
          <CiTwitter />
          <CiLinkedin />
        </div>
      </ul>
      </div>
      
    
     <div className="px-8 md:px-10 pb-10 flex justify-between text-sm bg-[#06011c]">
        <p className="text-[#FFFFFF]">© 2026 Digitools. All rights reserved.</p>
        <div className="flex gap-4 text-[#FFFFFF]">
          <p>Privacy Policy</p>
          <p>Terms of Service</p>
          <p>Cookies</p>
        </div>
      </div>

    </div>
    

  );
};

export default Footer2;
