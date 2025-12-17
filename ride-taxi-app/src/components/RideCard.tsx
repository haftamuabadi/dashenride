import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';
import { Driver } from '../types/Driver';
import { Ionicons } from '@expo/vector-icons';
import MapView, { Marker } from 'react-native-maps';

interface RideCardProps {
  driver: Driver & {
    photo?: string;
    rating?: number;
    completedRides?: number;
  };
  rightAction?: React.ReactNode;
  onPress?: () => void;
}

export default function RideCard({ driver, rightAction, onPress }: RideCardProps) {
  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.8}
      onPress={onPress}
    >
      <View style={styles.topRow}>
        {/* Photo */}
        <Image
          source={{ uri: driver.photo || 'https://randomuser.me/api/portraits/men/1.jpg' }}
          style={styles.photo}
        />

        {/* Name, Car, ETA */}
        <View style={styles.info}>
          <Text style={styles.name}>{driver.name}</Text>
          <Text style={styles.car}>{driver.car}</Text>
          <View style={styles.etaRow}>
            <Ionicons name="time" size={14} color="#fff" />
            <Text style={styles.etaText}>{driver.eta} min</Text>
          </View>

          {/* Rating & Completed Rides */}
          <View style={styles.ratingRow}>
            {Array.from({ length: 5 }).map((_, i) => (
              <Ionicons
                key={i}
                name={i < (driver.rating || 4) ? 'star' : 'star-outline'}
                size={14}
                color="#FFD700"
              />
            ))}
            <Text style={styles.completed}>
              {driver.completedRides || 0} rides
            </Text>
          </View>
        </View>

        {/* Right Action */}
        {rightAction && <View style={styles.rightAction}>{rightAction}</View>}
      </View>

      {/* Location Map Preview */}
      <MapView
        style={styles.map}
        scrollEnabled={false}
        zoomEnabled={false}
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
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  topRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  photo: { width: 60, height: 60, borderRadius: 30 },
  info: { flex: 1 },
  name: { fontSize: 16, fontWeight: '700' },
  car: { fontSize: 14, color: '#555', marginTop: 2 },
  etaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#6200ee',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
    marginTop: 4,
    alignSelf: 'flex-start',
  },
  etaText: { color: '#fff', marginLeft: 4, fontSize: 12, fontWeight: '600' },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
    gap: 4,
  },
  completed: { fontSize: 12, color: '#555', marginLeft: 6 },
  rightAction: { justifyContent: 'center', alignItems: 'center', marginLeft: 8 },
  map: {
    height: 120,
    borderRadius: 12,
    marginTop: 12,
  },
});
