const API_KEY = '5a440cb5134608779b764d1f271ac90d'; // Demo Key (or User's Key)
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

export const fetchWeather = async (city) => {
    try {
        const response = await fetch(`${BASE_URL}/weather?q=${city}&units=metric&appid=${API_KEY}`);
        if (!response.ok) throw new Error('City not found');
        const data = await response.json();
        return data;
    } catch (error) {
        console.error(error);
        return null;
    }
};

export const fetchForecast = async (lat, lon) => {
    try {
        const response = await fetch(`${BASE_URL}/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`);
        if (!response.ok) throw new Error('Forecast error');
        const data = await response.json();
        return data;
    } catch (error) {
        console.error(error);
        return null;
    }
};
