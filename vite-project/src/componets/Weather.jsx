import React, { useState,useEffect } from 'react'

const Weather = ()=> {

    const weatherData={
        chennai:50,
        madurai:62,
        ramnad:78,
        salem:25
    }

    const[city,setCity]=useState('');
    const temperature=weatherData[city]
    // if(temparature>30){
    //         alert('Heat Alert! Stay Hydrated')
    // }

      useEffect(() => {
    if (temperature > 30) {
      alert('Heat Alert! Stay Hydrated');
    }
  }, [temperature]);

  return (
    <div>
        <select onChange={(e)=>setCity(e.target.value)}>
            <option value=''>select City</option>
            {
                Object.keys(weatherData).map((e)=>(
                    <option value={e}>{e}</option>
                ))
            }

        </select>
        {
        city&& <p>current weather in{city} is{temperature}</p>
        }
    </div>
  )
}

export default Weather


/*4. City Weather Dashboard 
Scenario: Users select a city to view its weather. 
● Dropdown to select a city. 
● Display: Current weather in [City] is [Temperature]°C. 
● If temperature > 30°C → show warning: Heat Alert! Stay Hydrated. */










/*import { useState } from "react";

const WeatherDashboard = () => {
  const weatherData = {
    Chennai: 35,
    Bangalore: 26,
    Delhi: 32,
    Mumbai: 30
  };

  const [city, setCity] = useState("");
  const temperature = weatherData[city];

  return (
    <div>
      <h2>City Weather Dashboard</h2>

      <select onChange={(e) => setCity(e.target.value)}>
        <option value="">Select City</option>
        {Object.keys(weatherData).map((cityName) => (
          <option key={cityName} value={cityName}>
            {cityName}
          </option>
        ))}
      </select>

      {city && (
        <p>
          Current weather in <strong>{city}</strong> is{" "}
          <strong>{temperature}°C</strong>
        </p>
      )}

      {temperature > 30 && (
        <p style={{ color: "red" }}>
          ⚠️ Heat Alert! Stay Hydrated.
        </p>
      )}
    </div>
  );
};

export default WeatherDashboard;
*/