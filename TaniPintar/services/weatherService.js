import axios from 'axios';

// IMPORTANT: In a real application, you should never hardcode your API key.
// Use environment variables or a secure secrets management solution.
const API_KEY = process.env.EXPO_PUBLIC_WEATHER_API_KEY || 'YOUR_API_KEY_HERE';

const BASE_URL = 'http://api.weatherapi.com/v1';

export const getWeatherData = async (location) => {
  if (API_KEY === 'YOUR_API_KEY_HERE') {
    console.warn('API Key is not set. Please provide a valid WeatherAPI.com key.');
    return null;
  }

  try {
    const response = await axios.get(`${BASE_URL}/forecast.json`, {
      params: {
        key: API_KEY,
        q: location,
        days: 4, // Fetching 4 days of forecast as required
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching weather data:', error);
    // In a real app, you'd want to handle this error more gracefully
    return null;
  }
};
