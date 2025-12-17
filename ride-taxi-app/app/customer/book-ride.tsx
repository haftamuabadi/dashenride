import { View, Text, StyleSheet } from "react-native";

export default function BookRide() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Book a Ride</Text>
      <Text style={styles.subtitle}>Search destination + select driver</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 22, fontWeight: "700", marginBottom: 8 },
  subtitle: { color: "#555" },
});
