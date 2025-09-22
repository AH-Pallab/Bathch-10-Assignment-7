import React, { useState } from "react";
import bannerImg from "../assets/banner-main.png";

const Banner = ({ addCredits }) => {
  return (
    <div className="bg-[url('../src/assets/bg-shadow.png')] bg-black bg-cover w-full p-10 rounded-2xl mt-20 text-white flex flex-col items-center justify-center space-y-4">
      <img src={bannerImg} alt="" className="h-[200px]" />
      <h1 className="lg:text-4xl text-xl md:text-2xl font-bold text-center">
        Assemble Your Ultimate Dream 11 Cricket Team
      </h1>
      <p className="lg:text-xl md:text-base text-sm text-[rgba(255,255,255,0.7)]">
        Beyond Boundaries Beyond Limits
      </p>
      <div className="border border-[#E7FE29] rounded-2xl m-3">
        <button
          className="btn btn-warning bg-[#E7FE29] m-1 px-5 py-3 rounded-xl text-black"
          onClick={addCredits}
        >
          Claim Free Credits
        </button>
      </div>
    </div>
  );
};

export default Banner;
