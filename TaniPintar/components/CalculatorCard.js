import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, Button } from 'react-native';

const CalculatorCard = () => {
  const [landSize, setLandSize] = useState('');
  const [cropType, setCropType] = useState('Padi'); // Default crop type
  const [recommendation, setRecommendation] = useState(null);

  const calculateRecommendation = () => {
    // Basic calculation logic: 1 hectare of Padi needs 100kg Urea & 50kg NPK.
    // This logic will eventually live on the backend.
    const size = parseFloat(landSize);
    if (!size || size <= 0) {
      setRecommendation('Masukkan luas lahan yang valid.');
      return;
    }

    if (cropType === 'Padi') {
      const urea = size * 100;
      const npk = size * 50;
      setRecommendation(`Rekomendasi untuk ${size} Ha Padi:\n- ${urea} kg Urea\n- ${npk} kg NPK`);
    } else {
      setRecommendation('Kalkulasi untuk tanaman selain Padi akan segera tersedia.');
    }
  };

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Kalkulator Kebutuhan Pupuk</Text>
      <TextInput
        style={styles.input}
        placeholder="Luas Lahan (Hektar)"
        keyboardType="numeric"
        value={landSize}
        onChangeText={setLandSize}
      />
      {/* In a real app, this would be a dropdown picker */}
      <TextInput
        style={styles.input}
        placeholder="Jenis Tanaman"
        value={cropType}
        onChangeText={setCropType}
      />
      <Button title="Hitung Rekomendasi" onPress={calculateRecommendation} />
      {recommendation && (
        <View style={styles.resultContainer}>
          <Text style={styles.resultText}>{recommendation}</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 20,
    margin: 15,
    width: '90%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  input: {
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 5,
    marginBottom: 15,
    paddingHorizontal: 10,
  },
  resultContainer: {
    marginTop: 20,
    padding: 15,
    backgroundColor: '#E8F5E9', // A light green for the results
    borderRadius: 5,
  },
  resultText: {
    fontSize: 16,
    textAlign: 'center',
  },
});

export default CalculatorCard;
