import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import MapView, { Marker, Polyline } from "react-native-maps";

const mockRides = [
  {
    id: 1,
    pickup: "Airport Terminal 1",
    dropoff: "City Center Mall",
    fare: 22,
    distance: "12 km",
    pickupCoords: { latitude: 37.6213, longitude: -122.3790 },
    dropoffCoords: { latitude: 37.7749, longitude: -122.4194 },
  },
  {
    id: 2,
    pickup: "Green Park",
    dropoff: "Hilltop Hotel",
    fare: 18,
    distance: "9 km",
    pickupCoords: { latitude: 37.6335, longitude: -122.3910 },
    dropoffCoords: { latitude: 37.7599, longitude: -122.4148 },
  },
  {
    id: 3,
    pickup: "Metro Station",
    dropoff: "Tech Valley",
    fare: 30,
    distance: "20 km",
    pickupCoords: { latitude: 37.6097, longitude: -122.3331 },
    dropoffCoords: { latitude: 37.7989, longitude: -122.3989 },
  },
];

export default function DriverHome() {
  const router = useRouter();
  const [rides] = useState(mockRides);

  const renderRideCard = (item: typeof mockRides[0]) => {
    const scale = new Animated.Value(1);

    const handlePressIn = () => {
      Animated.spring(scale, { toValue: 0.97, useNativeDriver: true }).start();
    };

    const handlePressOut = () => {
      Animated.spring(scale, { toValue: 1, friction: 4, useNativeDriver: true }).start();
    };

    // Fallback coordinates
    const pickupCoords = item.pickupCoords || { latitude: 37.6213, longitude: -122.3790 };
    const dropoffCoords = item.dropoffCoords || { latitude: 37.7749, longitude: -122.4194 };

    return (
      <Animated.View style={{ transform: [{ scale }] }}>
        <TouchableOpacity
          style={styles.card}
          activeOpacity={0.85}
          onPress={() =>
            router.push({ pathname: "/rides", params: { rideId: item.id.toString() } })
          }
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
        >
          <View style={styles.row}>
            <Ionicons name="location" size={20} color="#27b050" />
            <Text style={styles.text}>{item.pickup}</Text>
          </View>

          <View style={styles.row}>
            <Ionicons name="flag" size={20} color="#444" />
            <Text style={styles.text}>{item.dropoff}</Text>
          </View>

          <View style={styles.footerRow}>
            <Text style={styles.fare}>${item.fare}</Text>
            <Text style={styles.distance}>{item.distance}</Text>
          </View>

          {/* Mini-map preview */}
          <MapView
            style={styles.miniMap}
            initialRegion={{
              latitude: (pickupCoords.latitude + dropoffCoords.latitude) / 2,
              longitude: (pickupCoords.longitude + dropoffCoords.longitude) / 2,
              latitudeDelta: Math.abs(pickupCoords.latitude - dropoffCoords.latitude) * 2 || 0.05,
              longitudeDelta: Math.abs(pickupCoords.longitude - dropoffCoords.longitude) * 2 || 0.05,
            }}
            scrollEnabled={false}
            zoomEnabled={false}
            rotateEnabled={false}
            pitchEnabled={false}
          >
            <Marker coordinate={pickupCoords} title="Pickup" pinColor="blue" />
            <Marker coordinate={dropoffCoords} title="Dropoff" pinColor="green" />
            <Polyline
              coordinates={[pickupCoords, dropoffCoords]}
              strokeColor="#27b050"
              strokeWidth={3}
            />
          </MapView>
        </TouchableOpacity>
      </Animated.View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Branding / Text Logo */}
      <View style={styles.header}>
        <Text style={styles.logoText}>
          Dashen<Text style={styles.logoHighlight}>Go</Text>
        </Text>
      </View>

      <Text style={styles.title}>Available Ride Requests</Text>

      <FlatList
        data={rides}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 30 }}
        renderItem={({ item }) => renderRideCard(item)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#eef2f5",
    paddingHorizontal: 16,
    paddingTop: 16,
  },

  header: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 16,
  },

  logoText: {
    fontSize: 28,
    fontWeight: "900",
    color: "#111",
    letterSpacing: 1.2,
  },

  logoHighlight: {
    color: "#4927b0ff",
  },

  title: {
    fontSize: 22,
    fontWeight: "800",
    marginBottom: 16,
    color: "#111",
  },

  card: {
    backgroundColor: "#fff",
    padding: 18,
    borderRadius: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#e6e6e6",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 10,
    elevation: 5,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
  },

  text: {
    marginLeft: 10,
    fontSize: 16,
    fontWeight: "500",
    color: "#333",
  },

  footerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 12,
  },

  fare: {
    fontSize: 20,
    fontWeight: "800",
    color: "#3c1dc5ff",
  },

  distance: {
    fontSize: 14,
    fontWeight: "600",
    color: "#555",
  },

  miniMap: {
    width: "100%",
    height: Dimensions.get("window").height * 0.2,
    borderRadius: 12,
    marginTop: 12,
  },
});
