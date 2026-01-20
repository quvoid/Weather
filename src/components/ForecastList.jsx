import React from 'react';

const ForecastList = ({ data }) => {
    if (!data) return <div className="card forecast-strip"><p>No forecast data</p></div>;

    // Filter to get one reading per day (e.g., noon)
    const dailyData = data.list.filter((reading) => reading.dt_txt.includes("12:00:00"));

    return (
        <div className="card forecast-strip" style={{ flexDirection: 'row', gap: '1rem', overflowX: 'auto' }}>
            {dailyData.map((day, index) => {
                const date = new Date(day.dt * 1000);
                const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
                const iconUrl = `https://openweathermap.org/img/wn/${day.weather[0].icon}.png`;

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
                        <span style={{ fontWeight: 'bold' }}>{Math.round(day.main.temp)}°</span>
                    </div>
                );
            })}
        </div>
    );
};

export default ForecastList;
