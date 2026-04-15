import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import PlayerSearch from "./pages/PlayerSearch";
import TeamComparison from "./pages/TeamComparison";
import Leaderboard from "./pages/Leaderboard";
import AIInsights from "./pages/AIInsights";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#0f1117]">
        <Navbar />
        <Routes>
          <Route path="/" element={<PlayerSearch />} />
          <Route path="/teams" element={<TeamComparison />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/insights" element={<AIInsights />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
