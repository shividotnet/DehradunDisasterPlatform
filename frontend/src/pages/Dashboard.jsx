import Navbar from "../components/Navbar";
import GISMap from "../components/GISMap";
import Waterlogging from "../components/Waterlogging";
import CitizenReports from "../components/CitizenReports";
import AIAdvisory from "../components/AIAdvisory";
import ResourceMap from "../components/ResourceMap";
import WeatherCard from "../components/WeatherCard";
import StatsBar from "../components/StatsBar";
import AIChat from "../components/AIChat";
import Analytics from "../components/Analytics";

export default function Dashboard() {
  return (
    <div className="dashboard">
      <Navbar />
      <h1 className="title">AI-GIS Disaster Intelligence Platform</h1>

      <p className="subtitle">Dehradun District, Uttarakhand</p>

      <GISMap />

      {/* <StatsBar /> */}

      <div className="grid">
        <WeatherCard />
        <Waterlogging />
        <AIAdvisory />

        <CitizenReports />
        <ResourceMap />
        <Analytics />

        <AIChat />
      </div>
    </div>
  );
}
