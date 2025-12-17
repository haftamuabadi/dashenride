import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { Platform, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type TabItem = {
  name: string;
  icon: string; // just use string here
  title: string;
};

export default function Layout() {
  const insets = useSafeAreaInsets();

  const tabs: TabItem[] = [
    { name: "home", icon: "home", title: "Home" },
    { name: "rides", icon: "car", title: "Rides" },
    { name: "earnings", icon: "wallet", title: "Earnings" },
    { name: "profile", icon: "person", title: "Profile" },
  ];

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#27b050",
        tabBarInactiveTintColor: "#777",
        tabBarStyle: {
          position: "absolute",
          bottom: 16 + insets.bottom,
          left: 16,
          right: 16,
          elevation: 10,
          backgroundColor: "#fff",
          borderRadius: 20,
          height: 70,
          paddingTop: 10,
          paddingBottom: Platform.OS === "ios" ? 20 : 10,
          shadowColor: "#000",
          shadowOpacity: 0.08,
          shadowOffset: { width: 0, height: 4 },
          shadowRadius: 6,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "600",
        },
      }}
    >
      {tabs.map((tab) => (
        <Tabs.Screen
          key={tab.name}
          name={tab.name}
          options={{
            title: tab.title,
            tabBarIcon: ({ color, size, focused }) => (
              <View
                style={{
                  width: 50,
                  height: 50,
                  borderRadius: 25,
                  justifyContent: "center",
                  alignItems: "center",
                  backgroundColor: focused ? "#27b05033" : "transparent",
                  shadowColor: focused ? "#27b050" : "#000",
                  shadowOpacity: focused ? 0.3 : 0,
                  shadowRadius: focused ? 8 : 0,
                  shadowOffset: { width: 0, height: 4 },
                  elevation: focused ? 6 : 0,
                }}
              >
                <Ionicons name={tab.icon as any} size={size} color={color} />
              </View>
            ),
          }}
        />
      ))}
    </Tabs>
  );
}
