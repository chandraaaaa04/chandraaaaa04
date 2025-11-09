import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';

const WeatherCard = ({ weatherData }) => {
  if (!weatherData) {
    return (
      <View style={styles.card}>
        <Text>Loading weather...</Text>
      </View>
    );
  }

  const { location, current } = weatherData;
  const iconUrl = current.condition.icon ? `https:${current.condition.icon}` : null;

  return (
    <View style={styles.card}>
      <Text style={styles.location}>{location.name}</Text>
      <View style={styles.weatherInfo}>
        {iconUrl && <Image source={{ uri: iconUrl }} style={styles.weatherIcon} />}
        <Text style={styles.temperature}>{`${current.temp_c}°C`}</Text>
      </View>
      <Text style={styles.condition}>{current.condition.text}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 20,
    margin: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    alignItems: 'center',
  },
  location: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  weatherInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  weatherIcon: {
    width: 50,
    height: 50,
    marginRight: 15,
  },
  temperature: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  condition: {
    fontSize: 18,
    color: '#666',
  },
});

export default WeatherCard;
