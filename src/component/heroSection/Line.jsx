import React from 'react';

const Line = () => {
    return (
        <div className="bg-[#4f39f6] py-10 px-20 ">
           <div className="flex items-center justify-around ">
              <div className="text-center">
                <h2 className="text-2xl font-bold text-white">50K+</h2>
                <p className=" text-white">Active Users</p>
              </div>
              <div className="text-center">
                <h2 className="text-2xl font-bold text-white">200+</h2>   
                <p className="text-white">Premium Tools</p>
              </div>
              <div className="text-center">
                <h2 className="text-2xl font-bold text-white">4.9</h2>   
                <p className="text-white">Rating</p>
              </div>
           </div> 
        </div>
    );
};

export default Line;