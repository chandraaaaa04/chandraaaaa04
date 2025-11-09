import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, ScrollView } from 'react-native';
import WeatherCard from '../../components/WeatherCard';
import PestAlertCard from '../../components/PestAlertCard';
import CalculatorCard from '../../components/CalculatorCard';
import { getWeatherData } from '../../services/weatherService';

// Placeholder data for a pest alert
const placeholderPestAlert = {
  id: 1,
  pestName: 'Wereng Coklat',
  location: 'Kecamatan Wara',
};

export default function HomeScreen() {
  const [weatherData, setWeatherData] = useState(null);
  const [pestAlert, setPestAlert] = useState(placeholderPestAlert);

  useEffect(() => {
    const fetchWeather = async () => {
      // Using a default location for now
      const data = await getWeatherData('Palopo');
      setWeatherData(data);
    };

    fetchWeather();
  }, []);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>TaniPintar Dashboard</Text>
      <PestAlertCard alert={pestAlert} />
      <WeatherCard weatherData={weatherData} />
      <CalculatorCard />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f0f4f7',
    alignItems: 'center',
    paddingVertical: 40, // Added more padding for better spacing
  },
  title: {
    fontSize: 28, // Increased font size for the main title
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  }
});
