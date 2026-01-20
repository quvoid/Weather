import { useState, useEffect } from 'react';
import './App.css';
import { Search, MapPin, Bell, User, Moon } from 'lucide-react';
import { fetchCoordinates, fetchWeather, getWeatherDescription, getWeatherIcon } from './api/weather';
import CurrentWeather from './components/CurrentWeather';
import ForecastList from './components/ForecastList';
import RainChart from './components/RainChart';

function App() {
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async () => {
    if (!city) return;
    setLoading(true);
    setError(null);

    // 1. Get Coordinates
    const coords = await fetchCoordinates(city);
    if (!coords) {
      setError('City not found');
      setLoading(false);
      return;
    }

    // 2. Get Weather
    const data = await fetchWeather(coords.latitude, coords.longitude);
    if (data) {
      // Structure data for our components
      setWeatherData({
        current: {
          temp: data.current.temperature_2m,
          humidity: data.current.relative_humidity_2m,
          wind: data.current.wind_speed_10m,
          feels_like: data.current.apparent_temperature,
          description: getWeatherDescription(data.current.weather_code),
          icon: getWeatherIcon(data.current.weather_code, data.current.is_day)
        },
        daily: data.daily, // contains arrays: time[], temperature_2m_max[], etc.
        location: {
          name: coords.name,
          country: coords.country
        }
      });
    } else {
      setError('Could not fetch weather data');
    }
    setLoading(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSearch();
  };

  // Initial load
  useEffect(() => {
    setCity('Seattle');
    handleSearch();
  }, []);

  return (
    <div className="app-container">
      {/* 1. Header */}
      <header className="header">
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <div className="icon-btn"><MapPin size={20} /></div>
          <span>{weatherData ? `${weatherData.location.name}, ${weatherData.location.country}` : 'Weather App'}</span>
        </div>

        <div className="search-bar">
          <Search size={20} color="#888" />
          <input
            type="text"
            placeholder="Search city..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={handleKeyDown}
          />
        </div>

        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <Moon size={20} />
          <User size={20} />
        </div>
      </header>

      {/* 2. Navigation */}
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: '2rem', fontWeight: 'bold' }}>
          <span style={{ color: '#fff' }}>Today</span>
          <span style={{ color: '#888' }}>Tomorrow</span>
          <span style={{ color: '#888' }}>Next 7 days</span>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button className="pill-btn active" style={{ background: '#8ca6db', padding: '0.5rem 1.5rem', borderRadius: '20px', border: 'none', color: '#000' }}>Forecast</button>
          <button className="pill-btn" style={{ background: 'transparent', color: '#888', border: 'none' }}>Air quality</button>
        </div>
      </nav>

      {/* 3. Main Dashboard Grid */}
      <main className="dashboard-grid">
        {/* Left Col: Main Weather */}
        {loading ? (
          <div className="card main-weather"><h3>Loading...</h3></div>
        ) : error ? (
          <div className="card main-weather" style={{ color: 'red' }}><h3>{error}</h3></div>
        ) : (
          <CurrentWeather data={weatherData ? weatherData.current : null} />
        )}

        {/* Middle Col: Forecast Strip */}
        <ForecastList daily={weatherData ? weatherData.daily : null} />

        {/* Right Col: Rain Chart */}
        <RainChart />

        {/* Bottom Area */}
        <div className="card map-area" style={{
          gridColumn: '1 / -1',
          backgroundImage: 'url(https://upload.wikimedia.org/wikipedia/commons/e/ec/World_map_blank_without_borders.svg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          minHeight: '200px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative'
        }}>
          <div style={{ background: 'rgba(0,0,0,0.7)', padding: '1rem', borderRadius: '15px' }}>
            <h3>Global Map Placeholder</h3>
            <button style={{ marginTop: '0.5rem', padding: '0.5rem 1rem', background: '#8ca6db', border: 'none', borderRadius: '5px' }}>Explore</button>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
