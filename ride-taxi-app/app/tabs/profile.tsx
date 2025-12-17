import React, { useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Linking,
} from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { getAvailableDrivers } from '../../src/services/mockApi';
import { Ionicons } from '@expo/vector-icons';
import MapView, { Marker } from 'react-native-maps';
import Header from '../../src/components/Header';

export default function Profile() {
  const params = useLocalSearchParams<{ driverId: string }>();
  const driverId = Number(params.driverId); // convert to number

  // Fetch drivers with extra properties
  const driver = useMemo(() => {
    const allDrivers = getAvailableDrivers().map((d) => ({
      ...d,
      photo: `https://randomuser.me/api/portraits/men/${d.id + 10}.jpg`,
      rating: Math.floor(Math.random() * 5) + 1,
      completedRides: Math.floor(Math.random() * 200),
    }));
    return allDrivers.find((d) => d.id === driverId);
  }, [driverId]);

  if (!driver) {
    return (
      <View style={styles.container}>
        <Header title="Driver Profile" />
        <View style={styles.content}>
          <Text>Driver not found.</Text>
        </View>
      </View>
    );
  }

  const callDriver = () => Linking.openURL(`tel:+1234567890`);
  const messageDriver = () => Linking.openURL(`sms:+1234567890`);

  return (
    <View style={styles.container}>
      <Header title="Driver Profile" />
      <View style={styles.content}>
        <View style={styles.topRow}>
          <Image source={{ uri: driver.photo }} style={styles.photo} />
          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text style={styles.name}>{driver.name}</Text>
            <Text style={styles.car}>{driver.car}</Text>
            <View style={styles.ratingRow}>
              {Array.from({ length: 5 }).map((_, i) => (
                <Ionicons
                  key={i}
                  name={i < driver.rating ? 'star' : 'star-outline'}
                  size={16}
                  color="#FFD700"
                />
              ))}
              <Text style={styles.completed}>{driver.completedRides} rides</Text>
            </View>
          </View>
        </View>

        <MapView
          style={styles.map}
          initialRegion={{
            latitude: driver.location.lat,
            longitude: driver.location.lng,
            latitudeDelta: 0.005,
            longitudeDelta: 0.005,
          }}
        >
          <Marker
            coordinate={{
              latitude: driver.location.lat,
              longitude: driver.location.lng,
            }}
            title={driver.name}
          />
        </MapView>

        <View style={styles.actions}>
          <TouchableOpacity style={styles.button} onPress={callDriver}>
            <Ionicons name="call" size={20} color="#fff" />
            <Text style={styles.buttonText}>Call</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={messageDriver}>
            <Ionicons name="chatbubble" size={20} color="#fff" />
            <Text style={styles.buttonText}>Message</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f2f5' },
  content: { padding: 16, flex: 1 },
  topRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  photo: { width: 80, height: 80, borderRadius: 40 },
  name: { fontSize: 20, fontWeight: '700' },
  car: { fontSize: 14, color: '#555', marginTop: 2 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', marginTop: 6, gap: 4 },
  completed: { fontSize: 12, color: '#555', marginLeft: 6 },
  map: { flex: 1, borderRadius: 12, marginVertical: 16 },
  actions: { flexDirection: 'row', justifyContent: 'space-around', marginTop: 16 },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#6200ee',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
  },
  buttonText: { color: '#fff', marginLeft: 6, fontWeight: '600' },
});
