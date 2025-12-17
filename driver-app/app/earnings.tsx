import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Switch,
  Animated,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

// Mock ride requests (simulate live updates)
const initialRides = [
  { id: 1, pickup: "Airport Terminal 1", dropoff: "City Center Mall", fare: 22, distance: "12 km" },
  { id: 2, pickup: "Green Park", dropoff: "Hilltop Hotel", fare: 18, distance: "9 km" },
];

export default function RideDetails() {
  const { rideId } = useLocalSearchParams();
  const router = useRouter();

  const [rides, setRides] = useState(initialRides);
  const [isOnline, setIsOnline] = useState(true);

  // Simulate new ride requests coming every 10 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      if (isOnline) {
        const newRide = {
          id: Math.floor(Math.random() * 1000),
          pickup: `Pickup Point ${Math.floor(Math.random() * 100)}`,
          dropoff: `Dropoff Point ${Math.floor(Math.random() * 100)}`,
          fare: Math.floor(Math.random() * 50) + 10,
          distance: `${Math.floor(Math.random() * 30) + 5} km`,
        };
        setRides((prev) => [newRide, ...prev]);
      }
    }, 10000);

    return () => clearInterval(interval);
  }, [isOnline]);

  const handleToggleOnline = () => setIsOnline((prev) => !prev);

  const renderRideCard = (item: typeof initialRides[0]) => {
    const scale = new Animated.Value(1);

    const handlePressIn = () => {
      Animated.spring(scale, { toValue: 0.97, useNativeDriver: true }).start();
    };

    const handlePressOut = () => {
      Animated.spring(scale, { toValue: 1, friction: 4, useNativeDriver: true }).start();
    };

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
          <Text style={styles.rideId}>Ride #{item.id}</Text>
          <View style={styles.row}>
            <Text style={styles.label}>Pickup:</Text>
            <Text style={styles.value}>{item.pickup}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Dropoff:</Text>
            <Text style={styles.value}>{item.dropoff}</Text>
          </View>
          <View style={styles.footerRow}>
            <Text style={styles.fare}>${item.fare}</Text>
            <Text style={styles.distance}>{item.distance}</Text>
          </View>
        </TouchableOpacity>
      </Animated.View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header / Text Logo */}
      <View style={styles.header}>
        <Text style={styles.logoText}>
          Ride<Text style={styles.logoHighlight}>Taxi</Text>
        </Text>
        <View style={styles.onlineToggle}>
          <Text style={{ fontWeight: "600", marginRight: 8 }}>Online</Text>
          <Switch
            value={isOnline}
            onValueChange={handleToggleOnline}
            thumbColor={isOnline ? "#27b050" : "#ccc"}
          />
        </View>
      </View>

      <Text style={styles.title}>Available Ride Requests</Text>

      <FlatList
        data={rides}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 30 }}
        renderItem={({ item }) => renderRideCard(item)}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            {isOnline ? "Waiting for new rides..." : "You are offline"}
          </Text>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#eef2f5",
    paddingHorizontal: 16,
    paddingTop: 10,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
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

  onlineToggle: {
    flexDirection: "row",
    alignItems: "center",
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

  rideId: {
    fontWeight: "700",
    marginBottom: 6,
    fontSize: 14,
    color: "#555",
  },

  row: {
    flexDirection: "row",
    marginBottom: 6,
  },

  label: {
    fontWeight: "600",
    color: "#333",
    marginRight: 6,
  },

  value: {
    fontWeight: "500",
    color: "#27b050",
  },

  footerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },

  fare: {
    fontSize: 20,
    fontWeight: "800",
    color: "#27b050",
  },

  distance: {
    fontSize: 14,
    fontWeight: "600",
    color: "#555",
  },

  emptyText: {
    textAlign: "center",
    marginTop: 40,
    fontSize: 16,
    color: "#777",
  },
});
