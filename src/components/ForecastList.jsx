import React from 'react';
import { getWeatherIcon } from '../api/weather';

const ForecastList = ({ daily }) => {
    if (!daily) return <div className="card forecast-strip"><p>No forecast data</p></div>;

    // Open-Meteo daily object has arrays: time[], weather_code[], temperature_2m_max[]
    // We will map over the first 6 days
    const days = daily.time.slice(0, 6);

    return (
        <div className="card forecast-strip" style={{ flexDirection: 'row', gap: '1rem', overflowX: 'auto' }}>
            {days.map((time, index) => {
                const date = new Date(time);
                const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
                const maxTemp = Math.round(daily.temperature_2m_max[index]);
                const code = daily.weather_code[index];
                const iconCode = getWeatherIcon(code, 1);
                const iconUrl = `https://openweathermap.org/img/wn/${iconCode}.png`;

                return (
                    <div key={index} style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        background: '#3a3a3a',
                        padding: '1rem',
                        borderRadius: '15px',
                        minWidth: '60px'
                    }}>
                        <span style={{ fontSize: '0.9rem', color: '#ccc' }}>{dayName}</span>
                        <img src={iconUrl} alt="icon" style={{ width: '40px' }} />
                        <span style={{ fontWeight: 'bold' }}>{maxTemp}°</span>
                    </div>
                );
            })}
        </div>
    );
};

export default ForecastList;
