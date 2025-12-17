import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";

export default function CustomerHome() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Customer Dashboard</Text>

      <TouchableOpacity 
        style={styles.button} 
        onPress={() => router.push("/customer/book-ride")}
      >
        <Text style={styles.btnText}>Book a Ride</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.button} 
        onPress={() => router.push("/customer/rides")}
      >
        <Text style={styles.btnText}>Ride History</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.button} 
        onPress={() => router.push("/customer/profile")}
      >
        <Text style={styles.btnText}>Profile</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 28, fontWeight: "700", marginBottom: 24 },
  button: {
    width: "80%",
    backgroundColor: "#6200ee",
    padding: 16,
    borderRadius: 12,
    marginBottom: 14,
  },
  btnText: { color: "#fff", textAlign: "center", fontWeight: "600" },
});
