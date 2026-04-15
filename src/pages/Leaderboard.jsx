import { useState, useEffect } from "react";
import { Line, LineChart, ResponsiveContainer } from "recharts";

function getMockLeaders(statKey) {
  const players = [
    { id: 175, name: "Shai Gilgeous-Alexander", team: "OKC", position: "G" },
    { id: 246, name: "Nikola Jokic", team: "DEN", position: "C" },
    { id: 115, name: "Luka Doncic", team: "DAL", position: "G" },
    { id: 434, name: "Giannis Antetokounmpo", team: "MIL", position: "F" },
    { id: 140, name: "Kevin Durant", team: "PHX", position: "F" },
    { id: 70, name: "Jaylen Brown", team: "BOS", position: "G" },
    { id: 30, name: "Stephen Curry", team: "GSW", position: "G" },
    { id: 192, name: "Donovan Mitchell", team: "CLE", position: "G" },
    { id: 221, name: "Zion Williamson", team: "NOP", position: "F" },
    { id: 333, name: "Anthony Edwards", team: "MIN", position: "G" },
  ];

  const baseStats = {
    pts: [32.1, 29.8, 28.4, 27.9, 26.5, 25.8, 24.9, 24.1, 23.7, 22.4],
    ast: [11.2, 9.8, 8.7, 7.9, 7.1, 6.8, 6.4, 6.0, 5.7, 5.2],
    reb: [14.2, 13.1, 11.8, 10.9, 10.2, 9.7, 9.1, 8.6, 8.1, 7.5],
    fg_pct: [0.638, 0.591, 0.562, 0.541, 0.528, 0.514, 0.501, 0.489, 0.478, 0.462],
  };

  return players.map((p, i) => ({
    rank: i + 1,
    ...p,
    value: baseStats[statKey][i],
    // Mini sparkline data: 5 recent game values slightly varied
    sparkline: Array.from({ length: 5 }, (_, j) => ({
      g: j + 1,
      v: parseFloat(
        (baseStats[statKey][i] * (0.85 + Math.random() * 0.3)).toFixed(1)
      ),
    })),
  }));
}

const STAT_OPTIONS = [
  { key: "pts", label: "Points" },
  { key: "ast", label: "Assists" },
  { key: "reb", label: "Rebounds" },
  { key: "fg_pct", label: "FG%" },
];

export default function Leaderboard() {
  const [selectedStat, setSelectedStat] = useState("pts");
  const [leaders, setLeaders] = useState(() => getMockLeaders("pts"));

  useEffect(() => {
    setLeaders(getMockLeaders(selectedStat));
  }, [selectedStat]);

  return (
    <div className="mx-auto max-w-4xl px-6 py-10">
      <h1 className="mb-1 text-2xl font-bold text-white">Leaderboard</h1>
      <p className="mb-6 text-sm text-gray-400">
        Top 10 NBA players by selected stat
      </p>

      <div className="mb-8 flex flex-row gap-3">
        {STAT_OPTIONS.map(({ key, label }) => (
          <button
            key={key}
            type="button"
            onClick={() => setSelectedStat(key)}
            className={`rounded-lg px-4 py-2 text-sm transition-colors ${
              selectedStat === key
                ? "bg-[#7F77DD] font-semibold text-white"
                : "border border-[#2a2d3e] bg-[#1a1d2e] text-gray-400 hover:text-white"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="space-y-2">
        {leaders.map((player) => (
          <div
            key={player.id}
            className="flex items-center gap-4 rounded-xl border border-[#2a2d3e] bg-[#1a1d2e] px-5 py-3"
          >
            <span className="w-8 shrink-0 text-lg font-bold text-[#7F77DD]">
              {player.rank}
            </span>
            <div className="min-w-0 flex-1">
              <div className="text-sm font-semibold text-white">{player.name}</div>
              <div className="text-xs text-gray-400">
                {player.team} · {player.position}
              </div>
            </div>
            <div className="h-8 w-20 shrink-0">
              <ResponsiveContainer width={80} height={32}>
                <LineChart data={player.sparkline}>
                  <Line
                    type="monotone"
                    dataKey="v"
                    stroke="#7F77DD"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <span className="w-16 shrink-0 text-right text-lg font-bold text-white">
              {selectedStat === "fg_pct"
                ? `${(player.value * 100).toFixed(1)}%`
                : player.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
