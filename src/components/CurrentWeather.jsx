import React from 'react';
import { Wind, Droplets, Sun } from 'lucide-react';

const CurrentWeather = ({ data }) => {
    if (!data) return <div className="card main-weather"><h3>Enter a city...</h3></div>;

    const { temp, humidity, wind, feels_like, description, icon } = data;
    const iconUrl = `https://openweathermap.org/img/wn/${icon}@4x.png`; // Using fallback icons

    return (
        <div className="card main-weather" style={{ background: 'linear-gradient(135deg, #a2d9ff 0%, #8ca6db 100%)', color: '#333' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3>Today</h3>
                <h3>{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</h3>
            </div>

            <div style={{ textAlign: 'center', margin: '1rem 0' }}>
                <img src={iconUrl} alt="weather icon" style={{ width: '100px' }} />
                <h1 style={{ fontSize: '4rem', margin: 0 }}>{Math.round(temp)}°</h1>
                <p style={{ textTransform: 'capitalize', fontSize: '1.2rem' }}>{description}</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: 'auto' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Wind size={18} />
                    <span>{wind} km/h</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Droplets size={18} />
                    <span>{humidity}%</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Sun size={18} />
                    <span>Feels {Math.round(feels_like)}°</span>
                </div>
            </div>
        </div>
    );
};

export default CurrentWeather;
