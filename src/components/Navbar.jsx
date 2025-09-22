import React from "react";
import logo from "../assets/logo.png";

const Navbar = ({ coin }) => {
  const coinLabel = coin == 0 ? "coin" : "coins";
  return (
    <div className="flex justify-between items-center fixed w-full h-20 z-20 px-7 backdrop-blur-lg bg-white/60">
      <img src={logo} alt="" className="w-16" />
      <div className="flex gap-4 items-center">
        <ul className=" gap-3 text-[rgba(19,19,19,0.7)] hidden md:flex">
          <li>Home </li>
          <li>Fixure </li>
          <li>Teams </li>
          <li>Schedules</li>
        </ul>
        <h4 className="font-bold border rounded-xl px-4 py-2 flex items-center gap-2">
          <span>{coin}</span>
          <span>{coinLabel}</span>
          <img
            src="https://img.icons8.com/?size=96&id=sPBQkuep9vDA&format=png"
            alt=""
            className="h-5"
          />
        </h4>
      </div>
    </div>
  );
};

export default Navbar;
