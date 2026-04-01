import React from "react";


const Footer1 = () => {
  return (
   < div >
    <div className="bg-[#4f39f6] text-white py-10 px-20 text-center">
      <p className="text-4xl font-bold">Ready to Transform Your Workflow?</p>
      <p className="text-gray-200 mt-4">
        Join thousands of professionals who are already using Digitools to work
        smarter. Start your free trial today.
      </p>
      <div className="flex gap-2 mt-4 items-center justify-center">
        <button className=" text-[#3a27c5] px-4 py-2  border-[#ffff] rounded-xl hover:bg-[#9ca4c5]  border bg-amber-50 font-bold">
          Explore Products
        </button>

        <button className="flex items-center gap-2  px-4 py-2 border border-[#ffff] text-[#3a27c5] rounded-xl hover:bg-[#9ca4c5]  bg-amber-50 font-bold">
          
          View Pricing
        </button>
        
      </div>
      <p className="text-gray-200 mt-4 text-sm">
          14-day free trial • No credit card required • Cancel anytime
        </p>
    </div>
    </div>
  );
};

export default Footer1;
