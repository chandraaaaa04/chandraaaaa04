import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';

const PestAlertCard = ({ alert }) => {
  if (!alert) {
    return null; // Don't render anything if there's no alert
  }

  // A placeholder image - in a real app, this would be dynamic
  const pestImageUrl = 'https://cdn-icons-png.flaticon.com/512/3097/3097871.png';

  return (
    <View style={[styles.card, styles.alertBackground]}>
      <Text style={styles.title}>Waspada Hama!</Text>
      <Image source={{ uri: pestImageUrl }} style={styles.pestImage} />
      <Text style={styles.pestName}>{alert.pestName}</Text>
      <Text style={styles.description}>
        Terdeteksi di wilayah Anda. Segera periksa tanaman Anda dan hubungi PPL jika diperlukan.
      </Text>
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
  alertBackground: {
    backgroundColor: '#FFDDC1', // A light orange/yellow to indicate caution
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#D84315', // A darker orange for the title
  },
  pestImage: {
    width: 60,
    height: 60,
    marginBottom: 10,
  },
  pestName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  description: {
    fontSize: 16,
    textAlign: 'center',
    color: '#333',
  },
});

export default PestAlertCard;
