import { useState } from 'react'
import axios from 'axios';

const WeatherApp = () => {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState('');


  const API_KEY = '2f32677b67142b067d0f3ede2c3d6484';

  const fetchWeather = async() =>{
    try{
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`

      );
      setWeather(response.data);
      setError('');  
    } catch (err){
      setError('City not found');
      setWeather(null);
    }
  };

  return(
    <div style={styles.container}>
      <h2>🌤️Weather App</h2>
      <input type='text'
      placeholder='Enter city'
      value={city}
      onChange={(e) => setCity (e.target.value)}
      style={styles.input}/>
      <button onClick={fetchWeather} style={styles.button}>Get Weather</button>

      {error && <p style={styles.error}>{error}</p>}

      {weather && (
        <div style={styles.result}>
          <h3>{weather.name}</h3>
          <p>{weather.weather[0].description}</p>
          <p>🌡️{weather.main.temp} C</p>
        </div>
      )}
    </div>
  );


};

const styles = {
  container: { textAlign: 'center', marginTop: '50px' },
  input: { padding: '10px', width: '200px', marginRight: '10px' },
  button: { padding: '10px 20px' },
  error: { color: 'red' },
  result: { marginTop: '20px' }
};

export default WeatherApp