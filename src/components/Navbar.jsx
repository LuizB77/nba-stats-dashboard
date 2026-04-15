import { NavLink } from "react-router-dom";

const linkClass = ({ isActive }) =>
  isActive
    ? "text-[#7F77DD] font-semibold"
    : "text-gray-400 hover:text-white";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-[#2a2d3e] bg-[#13151f] px-8 py-4">
      <div className="flex w-full items-center justify-between">
        <div className="text-lg font-bold text-white">
          🏀 NBA Stats
        </div>
        <div className="flex items-center gap-8 text-sm">
          <NavLink to="/" className={linkClass}>
            Player Search
          </NavLink>
          <NavLink to="/teams" className={linkClass}>
            Teams
          </NavLink>
          <NavLink to="/leaderboard" className={linkClass}>
            Leaderboard
          </NavLink>
          <NavLink to="/insights" className={linkClass}>
            AI Insights
          </NavLink>
        </div>
      </div>
    </nav>
  );
}
