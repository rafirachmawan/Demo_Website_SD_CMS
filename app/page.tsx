import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import StatsWave from "./components/StatsWave";
import PrincipalGreeting from "./components/PrincipalGreeting";
import HomeSections from "./components/HomeSections";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <StatsWave />
      <PrincipalGreeting />
      <HomeSections />
    </div>
  );
}
