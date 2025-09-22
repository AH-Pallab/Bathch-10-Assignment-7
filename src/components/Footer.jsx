import React from "react";
import logoFooter from "../assets/logo-footer.png";

const Footer = () => {
  return (
    <div className="text-[rgba(255,255,255,0.6)] relative mt-64 top-0 left-0 ">
      <div className="absolute w-full h-full">
        <div className="relative border-2 -top-48 left-1/2 transform -translate-x-1/2 rounded-xl  bg-white overflow-hidden w-[60%] p-5 md:p-10 lg:p-20 m-10 text-center space-y-4">
          <div className="absolute -bottom-10 -left-5 w-24 h-24 bg-sky-500 rounded-full shadow-7xl blur-xl"></div>
          <div className="absolute -top-10 -right-10 w-24 h-24 bg-orange-500 rounded-full shadow-7xl blur-xl"></div>

          <h2 className="md:text-3xl font-bold text-black">
            Subscribe to our Newsletter
          </h2>
          <p className="md:text-xl text-[rgba(19,19,19,0.7)] ">
            Get the latest updates and news right in your inbox!
          </p>
          <div>
            <input
              className="border md:px-7 px-2 py-3 rounded-lg ml-6 "
              type="text"
              placeholder="Enter your email"
            />
            <button className="bg-gradient-to-r from-[rgba(183,44,176,0.59)] to-[rgba(203,172,16,0.77)] px-7 py-3 text-black font-bold rounded-lg">
              Subscribe
            </button>
          </div>
        </div>
      </div>
      <div className="bg-[#06091A]">
        <div className="container p-2 md:p-4 lg:p-8 mx-auto ">
          <img src={logoFooter} alt="" className="block mx-auto mb-10 mt-44" />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div>
              <h2 className="text-white font-bold text-lg">About Us</h2>
              <p>
                We are a passionate team dedicated to providing the best
                services to our customers.
              </p>
            </div>
            <div className="space-y-3 lg:mx-auto">
              <h2 className="text-white font-bold text-lg">Quick Links</h2>
              <ul className="space-y-2">
                <li>Home </li>
                <li>Services </li>
                <li>About </li>
                <li>Contact</li>
              </ul>
            </div>
            <div className="space-y-3">
              <h2 className="text-white font-bold text-lg">Subscribe</h2>
              <p>Subscribe to our newsletter for the latest updates.</p>
              <div className="flex">
                <input
                  className="px-7 py-3 rounded-l-lg"
                  type="text"
                  placeholder="Enter your email"
                />
                <button className="bg-gradient-to-r from-[rgba(183,44,176,0.59)] to-[rgba(203,172,16,0.77)] px-7 py-3 text-black font-bold rounded-r-lg">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
          <hr className="my-10" />
          <p className="text-center">@2024 Your Company All Rights Reserved.</p>
        </div>
      </div>
    </div>
  );
};

export default Footer;
