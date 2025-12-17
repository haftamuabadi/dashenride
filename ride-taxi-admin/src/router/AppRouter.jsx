import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "../components/layout/Layout";
import Dashboard from "../pages/Dashboard";
import Drivers from "../pages/Drivers";
import Customers from "../pages/Customers";
import Payments from "../pages/Payments";


export default function AppRouter() {
return (
<BrowserRouter>
<Layout>
<Routes>
<Route path="/" element={<Dashboard />} />
<Route path="/drivers" element={<Drivers />} />
<Route path="/customers" element={<Customers />} />
<Route path="/payments" element={<Payments />} />
</Routes>
</Layout>
</BrowserRouter>
);
}