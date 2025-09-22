import { useEffect, useState } from "react";
import Cricketer from "./cricketer";

const Cricketers = ({ handleSelectedProduct, isAvailable }) => {
  const [cricketers, setCricketers] = useState([]);

  useEffect(() => {
    fetch("./cricketer.json")
      .then((res) => res.json())
      .then((data) => setCricketers(data));
  }, []);
  //console.log(cricketers);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mt-8 gap-6">
      {cricketers.map((cricketer) => (
        <Cricketer
          cricketer={cricketer}
          handleSelectedProduct={handleSelectedProduct}
          isAvailable={isAvailable}
          key={cricketer.name}
        ></Cricketer>
      ))}
    </div>
  );
};

export default Cricketers;
