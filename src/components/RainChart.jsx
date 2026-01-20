import React from 'react';

const RainChart = () => {
    // Mock data for the visual chart
    const bars = [30, 50, 20, 80, 40, 60, 30];

    return (
        <div className="card rain-chart">
            <h3>Chance of rain</h3>
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-end',
                height: '100%',
                paddingTop: '1rem'
            }}>
                {bars.map((height, i) => (
                    <div key={i} style={{
                        width: '15px',
                        height: `${height}%`,
                        background: i === 3 ? '#8ca6db' : '#444',
                        borderRadius: '10px'
                    }}></div>
                ))}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.5rem', color: '#888', fontSize: '0.8rem' }}>
                <span>10AM</span>
                <span>12PM</span>
                <span>2PM</span>
                <span>4PM</span>
            </div>
        </div>
    );
};

export default RainChart;
