import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Reports from "./pages/Reports";
import Predictions from "./pages/Predictions";
import Resources from "./pages/Resources";
import AnalyticsPage from "./pages/AnalyticsPage";
import CommandCenter from "./pages/CommandCenter";

import LiveNews from "./pages/LiveNews";
import Volunteer from "./pages/Volunteer";
import Simulation from "./pages/Simulation";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/reports" element={<Reports />} />

        <Route path="/predictions" element={<Predictions />} />

        <Route path="/resources" element={<Resources />} />

        <Route path="/analytics" element={<AnalyticsPage />} />

        <Route path="/command-center" element={<CommandCenter />} />

        <Route path="/live-news" element={<LiveNews />} />

        <Route path="/volunteer" element={<Volunteer />} />

        <Route path="/simulation" element={<Simulation />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
