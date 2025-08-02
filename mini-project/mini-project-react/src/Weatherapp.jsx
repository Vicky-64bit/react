import SearchBox from "./SearchBox";
import Infobox from "./Infobox";
import { useState } from "react";

export default function Weatherapp() {
  const [weatherInfo, setWeatherInfo] = useState({
    city: "Jaipur",
    feelsLike: 26.46,
    humidity: 91,
    temp: 25.48,
    tempMax: 25.48,
    tempMin: 25.48,
    weather: "broken clouds",
  });

  let updateInfo = (newInfo) => {
    setWeatherInfo(newInfo);
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Weather app</h2>
      <SearchBox updateInfo={updateInfo} />
      <Infobox info={weatherInfo} />
    </div>
  );
}
