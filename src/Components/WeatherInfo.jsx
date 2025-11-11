import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  FaSun,
  FaTint,
  FaWind,
  FaTachometerAlt,
  FaArrowLeft,
} from "react-icons/fa";

const API_KEY = "9e861f0a3cc378c7c3be3c390fed336e";
const WeatherInfo = () => {
  debugger;
  const { city } = useParams();
  // useParams Returns all dynamic URL parameters as an object
  const navigate = useNavigate();
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    //jab apko browser ke bahar koi side-effect karna ho jaise ke :
    //API call karni
    //setTimeout, setInterval chalana
    //localStorage se data lena
    //event listener add / remove karna to ye sab “side effects” kehlatay hain.
    //useEffect() ek special React hook hai jo kehta hai:"jab component render ho ya koi specific cheez (dependency) change ho, tab ye code chalao.”
    // is liye hum API calls, event listeners, etc. useEffect ke andar likhte hain.
    //hum weather API useEffect ke andar kyun likh rahe hain?
    //jab component load ho ya city change ho, hume naya weather data chahiye.
    // agar hum ye fetch directly component ke andar likh detay,to har re-render par API bar bar call ho jati.
    //useEffect ke andar likhne se hum control rakh saktay hain:

    const fetchWeather = async () => {
      debugger;
      // fetchWeather naam ka ek function banaya gaya hai.
      //async ek JavaScript keyword hai jo kehta hai is function ke andar asynchronous (wait karne wale) kaam honge.
      //agar aap function ko async nahi banaoge to await use nahi kar sakte.
      try {
        // STEP 1: Get latitude & longitude from city name
        const geoResponse = await fetch(
          //geoResponse ek raw HTTP response object hota hai, jisme:
          //status code (200, 404, etc.)
          //headers
          //aur data stream hoti hai (jo abhi readable JSON nahi hoti)
          //is liye agla step hota hai
          //const geoData = await geoResponse.json();
          `https://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=1&appid=${API_KEY}`
        );
        //fetch() ek JavaScript function hai jo internet se data mangta hai (API call).ye ek HTTP request bhejta hai given URL par (API endpoint).
        //https://api.openweathermap.org/geo/1.0/direct	ye OpenWeather ki Geocoding API hai. Ye city name se latitude/longitude deta hai.
        //q=${city}	  yahan aapka city name jaata hai (jaise Lahore, Karachi, Paris).
        //limit=1	    sirf ek result chahiye (agar multiple cities same name wali hain to sirf pehla mile).
        //appid=${API_KEY}	aapka personal API key jo verify karta hai ke aap authorized ho data lene ke liye.

        const geoData = await geoResponse.json();
        //ye line raw response ko JSON format mein convert karti hai taake aap easily data read kar sako.
        //await ka matlab hai ruk jao jab tak fetch se pura response nahi aa jata.
        //fetch() ek promise return karta hai (asynchronous hota hai).
        //agar await na likho, to code aage chala jaayega data aane se pehle.
        if (!geoData || geoData.length === 0) {
          //!geoData	agar geoData hi exist nahi karta (undefined ya null hai)
          //geoData.length === 0	ya agar geoData array empty hai (API ne kuch nahi diya)
          setError("City not found!");
          setWeather(null);
          //kyunki city nahi mili, to hum purana weather data clear kar dete hain.
          // agar ye na karein, to purani city ka weather screen pe reh sakta hai,jo confusing hoga.
          return;
        }

        const { lat, lon, name, country } = geoData[0];
        //agar upar ka if condition false hai (matlab city mil gayi),to ab hum API ke result ka pehla item nikalte hain:
        // geoData[0] = {
        //   name: "Lahore",
        //   lat: 31.5497,
        //   lon: 74.3436,
        //   country: "PK"
        // }
        // output kuch aiseee ho geeee.....
        // geoData = [{ name: "Lahore", lat: 31.5, lon: 74.3, country: "PK" }]

        // STEP 2: Fetch weather details using lat & lon
        const weatherResponse = await fetch(
          //fetch() ek promise return karta hai (kyunki ye network call hai).
          //await ka matlab hai: jab tak API ka response nahi aata, ruk jao — fir agla step chalao.
          //so weatherResponse mein ab raw HTTP response aajata hai.
          //example: Response { ok: true, status: 200, body: ReadableStream, ... }
          `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
        );
        const data = await weatherResponse.json();
        //ye line API ke raw response ko JSON object mein convert karti hai taake aap uske andar ka data use kar sako.
        console.log("data->>>>>>>", data);

        if (data.cod !== 200) {
          setError("Unable to fetch weather data!");
          setWeather(null);
          return;
        }

        // STEP 3: Set weather data
        const weatherData = {
          temp: `${Math.round(data.main.temp)}°C`,
          desc: data.weather[0].description,
          location: `${name}, ${country}`,
          sunset: new Date(data.sys.sunset * 1000).toLocaleTimeString(),
          humidity: `${data.main.humidity}%`,
          wind: `${data.wind.speed} m/s`,
          pressure: `${data.main.pressure} hPa`,
          icon: `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`,
        };

        setWeather(weatherData);
        setError("");
      } catch (err) {
        setError("Failed to fetch weather data.");
        console.error(err);
      }
    };

    fetchWeather();
  }, [city]);
  //is ka matlab hai sirf tab fetch chaley jab city change ho.

  const handleGoBack = () => {
    navigate("/");
  };

  if (error)
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-orange-50">
        <p className="text-lg text-red-600 font-medium mb-4">{error}</p>
        <button
          onClick={handleGoBack}
          className="flex items-center gap-2 bg-black text-white px-6 py-2 rounded-md hover:bg-gray-800"
        >
          <FaArrowLeft /> Go Back
        </button>
      </div>
    );

  if (!weather)
    //Agar weather ka data abhi available nahi hai.
    //jab component pehli dafa render hota hai, weather state abhi empty hoti hai (kyunki API call abhi chal rahi hoti hai).
    //useEffect background mein data fetch kar raha hota hai.
    //is dauran app ke paas abhi koi result nahi hai.
    //isi wajah se !weather condition true hoti hai.
    //So React ye check karta hai:
    //Kya weather data mil gaya?
    //Agar nahi mila, to niche likha hua UI show karo.
    return (
      <div className="flex items-center justify-center min-h-screen bg-orange-50">
        <p className="text-lg font-medium">Loading...</p>
      </div>
    );

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-b from-orange-100 to-white">
      <div className="bg-white shadow-lg rounded-xl p-10 w-80 text-center min-h-[520px] flex flex-col justify-between">
        <div>
          <h2 className="text-lg font-semibold mb-8">React Weather App</h2>

          {/* Temperature and weather type */}
          <div className="flex justify-between items-center mb-8">
            <div className="text-left">
              <h1 className="text-4xl font-bold">{weather.temp}</h1>
              <p className="text-sm text-gray-600 capitalize">{weather.desc}</p>
            </div>
            <img src={weather.icon} alt="Weather Icon" className="w-20 h-20" />
          </div>

          {/* Location */}
          <h3 className="text-2xl font-semibold mb-8">{weather.location}</h3>

          {/* Weather Info Section */}
          <div className="text-left">
            <p className="font-semibold mb-4">Weather Info</p>

            <div className="grid grid-cols-2 gap-6 text-sm">
              <div className="flex items-center space-x-2">
                <FaSun className="text-xl text-yellow-500" />
                <div>
                  <p>{weather.sunset}</p>
                  <p className="text-gray-500">Sunset</p>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <FaTint className="text-xl text-blue-500" />
                <div>
                  <p>{weather.humidity}</p>
                  <p className="text-gray-500">Humidity</p>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <FaWind className="text-xl text-teal-500" />
                <div>
                  <p>{weather.wind}</p>
                  <p className="text-gray-500">Wind</p>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <FaTachometerAlt className="text-xl text-orange-500" />
                <div>
                  <p>{weather.pressure}</p>
                  <p className="text-gray-500">Pressure</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Go Back Button with Icon */}
        <button
          onClick={handleGoBack}
          className="mt-10 bg-black text-white px-6 py-2 rounded-md hover:bg-gray-800 flex items-center justify-center gap-2 mx-auto"
        >
          <FaArrowLeft /> Go Back
        </button>
      </div>
    </div>
  );
};

export default WeatherInfo;
