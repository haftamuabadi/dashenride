import React, { useState } from 'react';
import { SafeAreaView, View, Text, TextInput, Button, Alert, StyleSheet } from 'react-native';
import Header from '../src/components/Header';

// Mock API service
const requestRide = async ({ from, to }: { from: string; to: string }) => {
  // Simulate API delay
  return new Promise<{ driver: { name: string } }>((resolve) =>
    setTimeout(() => resolve({ driver: { name: 'John Doe' } }), 1000)
  );
};

export default function RideRequest() {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');

  const onRequest = async () => {
    if (!from.trim() || !to.trim()) {
      return Alert.alert('Error', 'Please enter pickup and dropoff locations.');
    }

    try {
      const ride = await requestRide({ from, to });
      Alert.alert('Ride Requested', `Driver: ${ride.driver.name}`);
      setFrom('');
      setTo('');
    } catch (error) {
      Alert.alert('Error', 'Failed to request ride. Please try again.');
      console.error(error);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Request a Ride" />
      <View style={styles.form}>
        <Text style={styles.label}>Pickup</Text>
        <TextInput
          value={from}
          onChangeText={setFrom}
          placeholder="Enter pickup location"
          style={styles.input}
        />

        <Text style={styles.label}>Dropoff</Text>
        <TextInput
          value={to}
          onChangeText={setTo}
          placeholder="Enter dropoff location"
          style={styles.input}
        />

        <Button title="Confirm" onPress={onRequest} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  form: { padding: 16 },
  label: { fontSize: 16, marginBottom: 4 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    padding: 12,
    marginBottom: 16,
  },
});
