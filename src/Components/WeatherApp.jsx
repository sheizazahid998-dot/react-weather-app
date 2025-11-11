import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const WeatherApp = () => {
  const [city, setCity] = useState("");
  const navigate = useNavigate();

  const handleCityChange = (e) => {
    setCity(e.target.value);
  };

  const handleSearch = () => {
    debugger;
    console.log(" Current city value:", city);

    if (city.trim()) {
      navigate(`/weather/${city}`);
    } else {
      alert("Please enter a city name!");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-b from-orange-100 to-white">
      <div className="bg-white shadow-xl rounded-xl p-8 w-[340px] text-center">
        <h1 className="text-lg font-semibold mb-6">React Weather App</h1>

        <div className="flex flex-col items-center mb-20 relative">
          <img
            src="https://cdn-icons-png.flaticon.com/512/4834/4834559.png"
            alt="Weather Icon"
            className="h-44"
          />
        </div>

        <p className="font-medium mb-4">Find Weather of your city</p>

        <div className="flex">
          <input
            type="text"
            placeholder="City"
            value={city}
            onChange={handleCityChange}
            className="flex-1 border border-gray-300 rounded-l-md p-2 outline-none focus:border-black"
          />
          <button
            onClick={handleSearch}
            className="bg-black text-white px-4 rounded-r-md hover:bg-gray-800"
          >
            Search
          </button>
        </div>
      </div>
    </div>
  );
};

export default WeatherApp;
