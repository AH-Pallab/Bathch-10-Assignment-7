import React from "react";

const Players = ({ handlePlayers, isAvailable, selectedCriketers }) => {
  return (
    <div className="flex justify-between items-center mt-8 sticky top-20 z-10">
      <h2 className="text-2xl font-bold backdrop-blur-lg bg-white/60 p-4">
        {isAvailable
          ? "Available Players"
          : `Selected Players(${selectedCriketers}/6)`}
      </h2>
      <div className="border rounded-3xl flex ">
        <button
          className={`btn rounded-none border-none rounded-s-3xl ${
            isAvailable ? "bg-[#E7FE29] hover:bg-[#E7FE29]" : "bg-white"
          }`}
          onClick={() => handlePlayers("available")}
        >
          Available
        </button>
        <button
          className={`btn rounded-none border-none rounded-e-3xl ${
            isAvailable ? "bg-white " : "bg-[#E7FE29] hover:bg-[#E7FE29]"
          }`}
          onClick={() => handlePlayers("selected")}
        >
          Selected ({selectedCriketers})
        </button>
      </div>
    </div>
  );
};

export default Players;
