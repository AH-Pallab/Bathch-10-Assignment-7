import React, { useEffect } from "react";

const SelectedCricketerss = ({
  selectedCriketers,
  isAvailable,
  removeCricketer,
  handlePlayers,
}) => {
  //console.log(selectedCriketers);

  return (
    <div className={`mt-8 ${isAvailable ? "hidden" : ""}`}>
      {selectedCriketers.map((cricketer) => (
        <div className="flex border p-3 rounded-xl mb-4 items-center gap-5">
          <img
            src={cricketer.image_url}
            alt={cricketer.name}
            className="w-16 h-16 rounded-lg"
          />
          <div>
            <h3 className="text-2xl font-bold">{cricketer.name}</h3>
            <p className="text-[rgba(19,19,19,0.6)]">
              {cricketer.batting_style}
            </p>
          </div>
          <button
            onClick={() => removeCricketer(cricketer.name)}
            className="ml-auto"
          >
            <img
              src="https://img.icons8.com/?size=96&id=102550&format=png"
              className="w-7 h-7"
            />
          </button>
        </div>
      ))}
      <button
        className="btn bg-[#E7FE29]"
        onClick={() => handlePlayers("available")}
      >
        Add More Player
      </button>
    </div>
  );
};

export default SelectedCricketerss;
