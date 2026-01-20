// Open-Meteo API (No Key Required!)

// 1. Get Lat/Lon from City Name
export const fetchCoordinates = async (city) => {
    try {
        const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=en&format=json`);
        const data = await response.json();
        if (!data.results || data.results.length === 0) throw new Error('City not found');
        return data.results[0]; // Returns { latitude, longitude, name, country }
    } catch (error) {
        console.error("Geocoding Error:", error);
        return null;
    }
};

// 2. Get Weather Data using Lat/Lon
export const fetchWeather = async (lat, lon) => {
    try {
        const response = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto`
        );
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Weather Error:", error);
        return null;
    }
};

// Helper to interpret WMO Weather Codes
export const getWeatherDescription = (code) => {
    const codes = {
        0: "Clear sky",
        1: "Mainly clear", 2: "Partly cloudy", 3: "Overcast",
        45: "Fog", 48: "Depositing rime fog",
        51: "Light Drizzle", 53: "Moderate Drizzle", 55: "Dense Drizzle",
        61: "Slight Rain", 63: "Moderate Rain", 65: "Heavy Rain",
        71: "Slight Snow", 73: "Moderate Snow", 75: "Heavy Snow",
        95: "Thunderstorm",
    };
    return codes[code] || "Unknown";
};

// Helper to get Icon URL (using OpenWeather's icons as fallback for now, or just mapping to Lucide in component)
export const getWeatherIcon = (code, isDay = 1) => {
    // Simple mapping to OpenWeather icon codes for compatibility with current UI
    if (code === 0) return isDay ? '01d' : '01n';
    if (code >= 1 && code <= 3) return isDay ? '02d' : '02n';
    if (code >= 45 && code <= 48) return '50d';
    if (code >= 51 && code <= 67) return '10d';
    if (code >= 71 && code <= 77) return '13d';
    if (code >= 95) return '11d';
    return '01d';
};
