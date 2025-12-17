import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import MapView, { Marker } from "react-native-maps";
import MapViewDirections from "react-native-maps-directions";
import * as Location from "expo-location";

const GOOGLE_MAPS_APIKEY = "YOUR_GOOGLE_MAPS_API_KEY"; // Replace with your valid API key

export default function RideDetails() {
  const { rideId } = useLocalSearchParams();
  const router = useRouter();

  const [rideStarted, setRideStarted] = useState(false);
  const [driverLocation, setDriverLocation] = useState<{ latitude: number; longitude: number } | null>(null);
  const mapRef = useRef<MapView>(null);

  // Mock pickup and dropoff coordinates (replace with real ride data)
  const pickupLocation = { latitude: 37.6213, longitude: -122.3790 };
  const dropoffLocation = { latitude: 37.7749, longitude: -122.4194 };

  // Request location permission and track driver
  useEffect(() => {
    let locationSubscription: Location.LocationSubscription;

    const startTracking = async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        alert("Location permission denied!");
        return;
      }

      locationSubscription = await Location.watchPositionAsync(
        { accuracy: Location.Accuracy.High, distanceInterval: 5 },
        (location) => {
          const { latitude, longitude } = location.coords;
          setDriverLocation({ latitude, longitude });

          // Move map camera to driver location
          if (mapRef.current) {
            mapRef.current.animateCamera({ center: { latitude, longitude } }, { duration: 500 });
          }
        }
      );
    };

    if (rideStarted) startTracking();

    return () => {
      if (locationSubscription) locationSubscription.remove();
    };
  }, [rideStarted]);

  const handleStartRide = () => setRideStarted(true);

  return (
    <SafeAreaView style={styles.container}>
      {/* Header / Logo */}
      <View style={styles.header}>
        <Text style={styles.logoText}>
          Dashen<Text style={styles.logoHighlight}>Go</Text>
        </Text>
      </View>

      <Text style={styles.title}>Ride Request #{rideId}</Text>

      <View style={styles.card}>
        <Text style={styles.label}>
          Pickup: <Text style={styles.value}>Airport Terminal 1</Text>
        </Text>
        <Text style={styles.label}>
          Dropoff: <Text style={styles.value}>City Center Mall</Text>
        </Text>
        <Text style={styles.label}>
          Fare: <Text style={styles.value}>$22</Text>
        </Text>
        <Text style={styles.label}>
          Distance: <Text style={styles.value}>12 km</Text>
        </Text>
      </View>

      {/* Map showing route and real-time driver location */}
      {rideStarted && driverLocation && (
        <MapView
          ref={mapRef}
          style={styles.map}
          initialRegion={{
            latitude: driverLocation.latitude,
            longitude: driverLocation.longitude,
            latitudeDelta: 0.05,
            longitudeDelta: 0.05,
          }}
        >
          <Marker coordinate={pickupLocation} title="Pickup" pinColor="blue" />
          <Marker coordinate={dropoffLocation} title="Dropoff" pinColor="green" />
          <Marker coordinate={driverLocation} title="You" pinColor="#27b050" />

          <MapViewDirections
            origin={driverLocation}
            destination={dropoffLocation}
            apikey={GOOGLE_MAPS_APIKEY}
            strokeWidth={4}
            strokeColor="#27b050"
            optimizeWaypoints
          />
        </MapView>
      )}

      <View style={styles.buttonRow}>
        {!rideStarted ? (
          <>
            <TouchableOpacity
              activeOpacity={0.8}
              style={[styles.button, styles.reject]}
              onPress={() => router.back()}
            >
              <Text style={styles.btnText}>Reject</Text>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.8}
              style={[styles.button, styles.accept]}
              onPress={handleStartRide}
            >
              <Text style={styles.btnText}>Start Ride</Text>
            </TouchableOpacity>
          </>
        ) : (
          <TouchableOpacity
            activeOpacity={0.8}
            style={[styles.button, styles.accept, { width: "100%" }]}
            onPress={() => router.push("/earnings")}
          >
            <Text style={styles.btnText}>End Ride</Text>
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 20,
    backgroundColor: "#eef2f5",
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
    color: "#27b050",
  },

  title: {
    fontSize: 22,
    fontWeight: "800",
    marginBottom: 20,
    color: "#111",
  },

  card: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#e6e6e6",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 10,
    elevation: 5,
    marginBottom: 16,
  },

  label: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginBottom: 10,
  },

  value: {
    fontWeight: "700",
    color: "#27b050",
  },

  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 30,
  },

  button: {
    width: "48%",
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 6,
    elevation: 4,
  },

  accept: {
    backgroundColor: "#27b050",
  },

  reject: {
    backgroundColor: "#e63946",
  },

  btnText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },

  map: {
    width: "100%",
    height: Dimensions.get("window").height * 0.35,
    borderRadius: 16,
    marginBottom: 16,
  },
});
