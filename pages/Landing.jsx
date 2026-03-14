import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Landing from "../pages/Landing";
import CustomerDashboard from "../pages/CustomerDashboard";
import RetailDashboard from "../pages/RetailDashboard";
import SupplyDashboard from "../pages/SupplyDashboard";
import Analytics from "../pages/Analytics";
import Offers from "../pages/Offers";
import Inventory from "../pages/Inventory";
import GeofenceManager from "../pages/GeofenceManager";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />

        <Route path="/customer" element={<CustomerDashboard />} />
        <Route path="/retail" element={<RetailDashboard />} />
        <Route path="/supply" element={<SupplyDashboard />} />

        <Route path="/analytics" element={<Analytics />} />
        <Route path="/offers" element={<Offers />} />
        <Route path="/inventory" element={<Inventory />} />
        <Route path="/geofence" element={<GeofenceManager />} />
      </Routes>
    </Router>
  );
}