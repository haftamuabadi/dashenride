import React, { createContext, useContext, useState } from "react";

const AppContext = createContext();

export function AppProvider({ children }) {
  const [data, setData] = useState({
    drivers: [],
    customers: [],
    payments: [],
    settings: {
      siteName: "Ride Taxi",
      adminEmail: "admin@example.com",
      enableNotifications: true,
      defaultTheme: "light",
    },
  });

  const addCustomer = (customer) => {
    setData((prev) => ({
      ...prev,
      customers: [...prev.customers, customer],
    }));
  };

  const addDriver = (driver) => {
    setData((prev) => ({
      ...prev,
      drivers: [...prev.drivers, driver],
    }));
  };

  return (
    <AppContext.Provider value={{ data, setData, addCustomer, addDriver }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
