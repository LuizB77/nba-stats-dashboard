import { useState, useEffect } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import SkeletonCard from "../components/SkeletonCard";

const TEAMS = [
  // Atlantic
  { id: 2, name: "Boston Celtics", abbreviation: "BOS" },
  { id: 3, name: "Brooklyn Nets", abbreviation: "BKN" },
  { id: 20, name: "New York Knicks", abbreviation: "NYK" },
  { id: 23, name: "Philadelphia 76ers", abbreviation: "PHI" },
  { id: 28, name: "Toronto Raptors", abbreviation: "TOR" },
  // Central
  { id: 5, name: "Chicago Bulls", abbreviation: "CHI" },
  { id: 6, name: "Cleveland Cavaliers", abbreviation: "CLE" },
  { id: 9, name: "Detroit Pistons", abbreviation: "DET" },
  { id: 12, name: "Indiana Pacers", abbreviation: "IND" },
  { id: 17, name: "Milwaukee Bucks", abbreviation: "MIL" },
  // Southeast
  { id: 1, name: "Atlanta Hawks", abbreviation: "ATL" },
  { id: 4, name: "Charlotte Hornets", abbreviation: "CHA" },
  { id: 16, name: "Miami Heat", abbreviation: "MIA" },
  { id: 22, name: "Orlando Magic", abbreviation: "ORL" },
  { id: 30, name: "Washington Wizards", abbreviation: "WAS" },
  // Northwest
  { id: 8, name: "Denver Nuggets", abbreviation: "DEN" },
  { id: 18, name: "Minnesota Timberwolves", abbreviation: "MIN" },
  { id: 21, name: "Oklahoma City Thunder", abbreviation: "OKC" },
  { id: 25, name: "Portland Trail Blazers", abbreviation: "POR" },
  { id: 29, name: "Utah Jazz", abbreviation: "UTA" },
  // Pacific
  { id: 10, name: "Golden State Warriors", abbreviation: "GSW" },
  { id: 13, name: "LA Clippers", abbreviation: "LAC" },
  { id: 14, name: "Los Angeles Lakers", abbreviation: "LAL" },
  { id: 24, name: "Phoenix Suns", abbreviation: "PHX" },
  { id: 26, name: "Sacramento Kings", abbreviation: "SAC" },
  // Southwest
  { id: 7, name: "Dallas Mavericks", abbreviation: "DAL" },
  { id: 11, name: "Houston Rockets", abbreviation: "HOU" },
  { id: 15, name: "Memphis Grizzlies", abbreviation: "MEM" },
  { id: 19, name: "New Orleans Pelicans", abbreviation: "NOP" },
  { id: 27, name: "San Antonio Spurs", abbreviation: "SAS" },
];

const DIVISIONS = [
  { label: "Atlantic", abbr: "ATL_DIV", ids: [1, 2, 3, 4, 5] },
  { label: "Central", abbr: "CEN", ids: [6, 7, 8, 9, 10] },
  { label: "Southeast", abbr: "SE", ids: [11, 12, 13, 14, 15] },
  { label: "Northwest", abbr: "NW", ids: [16, 17, 18, 19, 20] },
  { label: "Pacific", abbr: "PAC", ids: [21, 22, 23, 24, 25] },
  { label: "Southwest", abbr: "SW", ids: [26, 27, 28, 29, 30] },
];

function getMockTeamStats(teamId) {
  const s = teamId;
  return {
    pts: parseFloat((105 + s * 0.5).toFixed(1)),
    ast: parseFloat((23 + s * 0.3).toFixed(1)),
    reb: parseFloat((42 + s * 0.2).toFixed(1)),
    fg_pct: parseFloat((0.44 + s * 0.002).toFixed(3)),
    fg3_pct: parseFloat((0.34 + s * 0.001).toFixed(3)),
  };
}

const STAT_ROWS = [
  { label: "PPG", key: "pts", pct: false },
  { label: "APG", key: "ast", pct: false },
  { label: "RPG", key: "reb", pct: false },
  { label: "FG%", key: "fg_pct", pct: true },
  { label: "3P%", key: "fg3_pct", pct: true },
];

export default function TeamComparison() {
  const [teamA, setTeamA] = useState(null);
  const [teamB, setTeamB] = useState(null);
  const [statsA, setStatsA] = useState(null);
  const [statsB, setStatsB] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!teamA || !teamB) {
      setStatsA(null);
      setStatsB(null);
      setLoading(false);
      return;
    }

    let cancelled = false;

    async function compareTeams() {
      setLoading(true);
      await new Promise((res) => setTimeout(res, 600));
      if (cancelled) return;
      setStatsA(getMockTeamStats(teamA.id));
      setStatsB(getMockTeamStats(teamB.id));
      setLoading(false);
    }

    compareTeams();

    return () => {
      cancelled = true;
    };
  }, [teamA, teamB]);

  const chartData =
    statsA && statsB
      ? [
          { stat: "PPG", teamA: statsA.pts, teamB: statsB.pts },
          { stat: "APG", teamA: statsA.ast, teamB: statsB.ast },
          { stat: "RPG", teamA: statsA.reb, teamB: statsB.reb },
        ]
      : [];

  const handleTeamChange = (side, e) => {
    const v = e.target.value;
    if (!v) {
      if (side === "A") setTeamA(null);
      else setTeamB(null);
      return;
    }
    const id = parseInt(v, 10);
    const team = TEAMS.find((t) => t.id === id) ?? null;
    if (side === "A") setTeamA(team);
    else setTeamB(team);
  };

  const showComparison =
    statsA && statsB && !loading && teamA && teamB;

  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      <h1 className="mb-1 text-2xl font-bold text-white">Team Comparison</h1>
      <p className="mb-8 text-sm text-gray-400">
        Compare any two NBA teams head-to-head
      </p>

      <div className="grid grid-cols-2 gap-6">
        <div>
          <label className="mb-2 block text-sm text-gray-400">Team A</label>
          <select
            value={teamA?.id ?? ""}
            onChange={(e) => handleTeamChange("A", e)}
            className="w-full rounded-xl border border-[#2a2d3e] bg-[#1a1d2e] px-4 py-3 text-white"
          >
            <option value="">Select a team</option>
            {DIVISIONS.map((div) => (
              <optgroup key={div.label} label={div.label}>
                {TEAMS.filter((t) => div.ids.includes(t.id)).map((team) => (
                  <option key={team.id} value={team.id}>
                    {team.name}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-2 block text-sm text-gray-400">Team B</label>
          <select
            value={teamB?.id ?? ""}
            onChange={(e) => handleTeamChange("B", e)}
            className="w-full rounded-xl border border-[#2a2d3e] bg-[#1a1d2e] px-4 py-3 text-white"
          >
            <option value="">Select a team</option>
            {DIVISIONS.map((div) => (
              <optgroup key={div.label} label={div.label}>
                {TEAMS.filter((t) => div.ids.includes(t.id)).map((team) => (
                  <option key={team.id} value={team.id}>
                    {team.name}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </div>
      </div>

      {teamA && teamB && loading && (
        <div className="mt-8 grid grid-cols-3 gap-4 sm:grid-cols-5">
          {Array.from({ length: 5 }, (_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      )}

      {showComparison && (
        <>
          <div className="mb-6 mt-8 flex justify-between">
            <span className="text-lg font-bold text-[#7F77DD]">{teamA.name}</span>
            <span className="text-right text-lg font-bold text-[#a78bfa]">
              {teamB.name}
            </span>
          </div>

          {STAT_ROWS.map(({ label, key, pct }) => {
            const valA = statsA[key];
            const valB = statsB[key];
            const aWins = valA > valB;
            const bWins = valB > valA;
            const leftText = pct
              ? `${(valA * 100).toFixed(1)}%`
              : String(valA);
            const rightText = pct
              ? `${(valB * 100).toFixed(1)}%`
              : String(valB);
            return (
              <div
                key={label}
                className="mb-3 rounded-xl border border-[#2a2d3e] bg-[#1a1d2e] px-5 py-4"
              >
                <div className="mb-2 text-center text-xs uppercase text-gray-400">
                  {label}
                </div>
                <div className="flex justify-between">
                  <span
                    className={
                      aWins ? "font-bold text-green-400" : "text-white"
                    }
                  >
                    {leftText}
                  </span>
                  <span
                    className={
                      bWins ? "font-bold text-green-400" : "text-white"
                    }
                  >
                    {rightText}
                  </span>
                </div>
              </div>
            );
          })}

          <div className="mt-6 rounded-xl border border-[#2a2d3e] bg-[#1a1d2e] p-5">
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2a2d3e" />
                <XAxis
                  dataKey="stat"
                  tick={{ fill: "#9ca3af", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: "#9ca3af", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  width={35}
                />
                <Tooltip
                  contentStyle={{
                    background: "#1a1d2e",
                    border: "1px solid #2a2d3e",
                    borderRadius: "8px",
                    color: "#fff",
                  }}
                  cursor={{ fill: "rgba(127,119,221,0.08)" }}
                />
                <Legend />
                <Bar
                  dataKey="teamA"
                  fill="#7F77DD"
                  name={teamA.name}
                  radius={[4, 4, 0, 0]}
                />
                <Bar
                  dataKey="teamB"
                  fill="#a78bfa"
                  name={teamB.name}
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </>
      )}
    </div>
  );
}
