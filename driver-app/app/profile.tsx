import React, { useState } from "react";
import { View, Text, StyleSheet, Switch, Image, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function DriverProfile() {
  const [available, setAvailable] = useState(true);

  return (
    <SafeAreaView style={styles.container}>
      {/* Header / Text Logo */}
      <View style={styles.header}>
        <Text style={styles.logoText}>
          Ride<Text style={styles.logoHighlight}>Taxi</Text>
        </Text>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 30 }}>
        <Text style={styles.title}>Driver Profile</Text>

        <View style={styles.card}>
          <Image
            source={{ uri: "https://randomuser.me/api/portraits/men/40.jpg" }}
            style={styles.avatar}
          />

          <Text style={styles.name}>James Carter</Text>
          <Text style={styles.label}>Driver ID: <Text style={styles.bold}>DRV-1022</Text></Text>

          <View style={styles.row}>
            <Text style={styles.label}>Available for rides</Text>
            <Switch
              value={available}
              onValueChange={setAvailable}
              thumbColor={available ? "#27b050" : "#ccc"}
            />
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Completed Rides</Text>
              <Text style={styles.statValue}>426</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Rating</Text>
              <Text style={styles.statValue}>4.8 ⭐️</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#eef2f5", paddingHorizontal: 16, paddingTop: 10 },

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
    marginBottom: 16,
    color: "#111",
  },

  card: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#e6e6e6",

    // iOS shadow
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 10,

    // Android shadow
    elevation: 5,
  },

  avatar: { width: 100, height: 100, borderRadius: 50, alignSelf: "center" },

  name: { fontSize: 22, fontWeight: "700", textAlign: "center", marginTop: 12 },

  label: { fontSize: 16, marginTop: 10, color: "#333" },

  bold: { fontWeight: "700" },

  row: {
    marginTop: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  statsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 20,
  },

  statBox: {
    backgroundColor: "#f7f9fa",
    padding: 14,
    borderRadius: 12,
    width: "48%",
    alignItems: "center",
  },

  statLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#555",
    marginBottom: 6,
  },

  statValue: {
    fontSize: 18,
    fontWeight: "800",
    color: "#27b050",
  },
});
