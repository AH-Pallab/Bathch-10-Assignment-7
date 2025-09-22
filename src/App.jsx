import { useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import Banner from "./components/Banner";
import Players from "./components/Players";
import Cricketers from "./components/Cricketers";
import SelectedCricketerss from "./selectedCricketerss";
import Footer from "./components/Footer";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  // add free credits function
  const [coin, setCoin] = useState(0);
  const addCredits = () => {
    setCoin((prevCoin) => prevCoin + 3600000);
    toast.success("Coin Added Successfully");
    //console.log("New coin balance:", coin + 1600000);
  };

  // Handle players toggle
  const [Available, setAvailable] = useState(true);
  const handlePlayers = (value) => {
    const isAvailable = value === "available";
    setAvailable(isAvailable);
  };
  // Handle Cricketers selection

  const [selectedCriketers, setSelectedCriketers] = useState([]);
  const handleSelectedProduct = (name) => {
    //console.log(name.price);
    setCoin((prevCoin) => prevCoin - name.price);
    if (selectedCriketers.find((p) => p.name === name.name)) {
      //alert("Already Added!!!");
      toast.error("Player Already Added!!!");
      setCoin((prevCoin) => prevCoin + name.price);
      return;
    }

    if (selectedCriketers.length >= 6) {
      //alert("You can only add 6 players");
      toast.error("You can only add 6 players");
      setCoin((prevCoin) => prevCoin + name.price);
      return;
    }
    if (name.price > coin) {
      //alert("Not enough coin");
      toast.error("Not enough coin");
      setCoin((prevCoin) => prevCoin + name.price);
      return;
    }
    const newProduct = [...selectedCriketers, name];
    toast.success("Player Added successfully");

    if (newProduct.length == 6) {
      toast.success("6 Players added successfully");
    }

    setSelectedCriketers(newProduct);
  };
  // console.log(selectedCriketers[0].name);
  // Handle remove section
  const removeCricketer = (name) => {
    //console.log(name);
    const newArr = selectedCriketers.filter((p) => p.name !== name);
    setSelectedCriketers(newArr);
    toast.error("Player removed");
  };

  return (
    <div className="sora-font">
      <Navbar coin={coin}></Navbar>
      <div className="container p-2 md:p-4 lg:p-8 mx-auto">
        <Banner addCredits={addCredits}></Banner>
        <Players
          handlePlayers={handlePlayers}
          isAvailable={Available}
          selectedCriketers={selectedCriketers.length}
        ></Players>
        <Cricketers
          handleSelectedProduct={handleSelectedProduct}
          isAvailable={Available}
        ></Cricketers>
        <SelectedCricketerss
          selectedCriketers={selectedCriketers}
          handlePlayers={handlePlayers}
          removeCricketer={removeCricketer}
          isAvailable={Available}
          key={selectedCriketers[0]}
        ></SelectedCricketerss>
      </div>
      <Footer></Footer>
      <ToastContainer position="top-center" autoClose={5000}></ToastContainer>
    </div>
  );
}

export default App;
