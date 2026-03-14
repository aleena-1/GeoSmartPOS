import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Landing from "./pages/Landing";
import CustomerDashboard from "./pages/CustomerDashboard";
import RetailDashboard from "./pages/RetailDashboard";
import SupplyDashboard from "./pages/SupplyDashboard";

function App() {
  return (
    <Router>

      {/* Global Navigation */}
      <Navbar />

      {/* Page Routes */}
      <Routes>

        <Route path="/" element={<Landing />} />

        <Route path="/customer" element={<CustomerDashboard />} />

        <Route path="/retail" element={<RetailDashboard />} />

        <Route path="/supply" element={<SupplyDashboard />} />

      </Routes>

    </Router>
  );
}

export default App;