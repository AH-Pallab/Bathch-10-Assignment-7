import React from "react";

const Cricketer = ({ cricketer, handleSelectedProduct, isAvailable }) => {
  return (
    <div
      className={`border rounded-2xl p-6 space-y-6 ${
        isAvailable ? "" : "hidden"
      }`}
    >
      <div className="w-full h-[240px] overflow-hidden">
        <img
          src={cricketer.image_url}
          alt={cricketer.name}
          className="w-full h-full object-cover object-top rounded-2xl"
        />
      </div>
      <div className="flex gap-6 items-center ">
        <img
          src="https://img.icons8.com/?size=60&id=77883&format=png"
          alt=""
          className="w-10"
        />
        <p className="font-semibold text-xl">{cricketer.name}</p>
      </div>
      <div className="flex gap-4 items-center text-[#1313139d] ml-2">
        <img
          src="https://img.icons8.com/?size=100&id=2755&format=png"
          className="w-6"
          alt=""
        />
        <p>{cricketer.country}</p>
        <p className="btn ml-auto">{cricketer.role}</p>
      </div>
      <hr />
      <div className="font-bold space-y-3">
        <h3>Ratings</h3>
        <p>
          Batting Style:{" "}
          <span className="text-[#1313139d]">{cricketer.batting_style}</span>{" "}
        </p>
        <div className="flex justify-between">
          <p>
            Price:{" "}
            <span className="text-[#1313139d] "> ${cricketer.price}</span>
          </p>
          <button
            className="btn"
            onClick={() => handleSelectedProduct(cricketer)}
          >
            Choose Player
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cricketer;
