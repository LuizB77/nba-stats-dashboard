import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useNBAData } from "../hooks/useNBAData";
import { formatPlayerCards, formatPlayerStats } from "../utils/formatStats";
import StatCard from "../components/StatCard";
import SkeletonCard from "../components/SkeletonCard";
import PlayerChart from "../components/PlayerChart";

export default function PlayerSearch() {
  const navigate = useNavigate();
  const { searchPlayer, getSeasonAverages } = useNBAData();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [selectedPlayer, setSelectedPlayer] = useState(null);
  const [seasonStats, setSeasonStats] = useState(null);
  const [loadingSearch, setLoadingSearch] = useState(false);
  const [loadingStats, setLoadingStats] = useState(false);

  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 3) {
      setResults([]);
      setLoadingSearch(false);
      return;
    }

    let cancelled = false;
    const id = setTimeout(async () => {
      try {
        setLoadingSearch(true);
        const data = await searchPlayer(query);
        if (cancelled) return;
        console.log("Search results:", data);
        setResults(data.filter((p) => p.team != null));
      } catch (err) {
        if (!cancelled) console.error("Search error:", err);
      } finally {
        if (!cancelled) setLoadingSearch(false);
      }
    }, 400);

    return () => {
      cancelled = true;
      clearTimeout(id);
    };
  }, [query]);

  const handleSelectPlayer = async (player) => {
    setSelectedPlayer(player);
    setResults([]);
    setLoadingStats(true);
    setSeasonStats(null);
    try {
      const stats = await getSeasonAverages(player.id);
      setSeasonStats(stats);
    } catch {
      setSeasonStats(null);
    } finally {
      setLoadingStats(false);
    }
  };

  const showDropdown = results.length > 0 && !selectedPlayer;
  const cardItems = seasonStats ? formatPlayerCards(seasonStats) : [];
  const chartData =
    seasonStats != null ? formatPlayerStats(selectedPlayer, seasonStats) : [];

  return (
    <div className="mx-auto max-w-4xl px-6 py-10">
      {console.log("Rendering results:", results, "selectedPlayer:", selectedPlayer)}
      <h1 className="mb-1 text-2xl font-bold text-white">Player Search</h1>
      <p className="mb-6 text-sm text-gray-400">
        Search any NBA player and view their 2024-25 season stats
      </p>

      <div>
        <div className="flex w-full flex-row">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => {
              setSelectedPlayer(null);
              setSeasonStats(null);
            }}
            placeholder="Search players..."
            className="min-w-0 flex-1 rounded-xl border border-[#2a2d3e] bg-[#1a1d2e] px-4 py-3 text-white placeholder-gray-500 focus:border-[#7F77DD] focus:outline-none"
          />
        </div>
        <p className="mt-2 text-xs text-gray-500">
          Type at least 3 letters to search
        </p>
      </div>

      {showDropdown && (
        <div className="mt-2 overflow-hidden rounded-xl border border-[#2a2d3e] bg-[#1a1d2e]">
          {results.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => handleSelectPlayer(p)}
              className="flex w-full cursor-pointer items-center justify-between px-4 py-3 text-left text-sm text-white hover:bg-[#22253a]"
            >
              <span>
                {p.first_name} {p.last_name}
              </span>
              <span className="text-gray-400">
                {p.position} · {p.team?.full_name ?? "—"}
              </span>
            </button>
          ))}
        </div>
      )}

      {selectedPlayer && loadingStats && (
        <div className="mt-8 grid grid-cols-3 gap-4 sm:grid-cols-5">
          {Array.from({ length: 5 }, (_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      )}

      {selectedPlayer && !loadingStats && seasonStats != null && (
        <>
          <h2 className="mb-1 mt-8 text-xl font-bold text-white">
            {selectedPlayer.first_name} {selectedPlayer.last_name}
          </h2>
          <p className="mb-6 text-sm text-gray-400">
            {selectedPlayer.team?.full_name ?? "—"} · {selectedPlayer.position}
          </p>
          <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {cardItems.map((c) => (
              <StatCard
                key={c.label}
                label={c.label}
                value={c.value}
                unit={c.unit}
              />
            ))}
          </div>
          <PlayerChart data={chartData} title="Season Averages" />
          <button
            type="button"
            onClick={() => {
              const statsString = `${selectedPlayer.first_name} ${selectedPlayer.last_name} | ${selectedPlayer.team.full_name} | ${selectedPlayer.position} | PPG: ${seasonStats.pts}, APG: ${seasonStats.ast}, RPG: ${seasonStats.reb}, FG%: ${(seasonStats.fg_pct * 100).toFixed(1)}%, 3P%: ${(seasonStats.fg3_pct * 100).toFixed(1)}%`;
              navigate("/insights", { state: { statsInput: statsString } });
            }}
            className="mt-4 w-full rounded-xl bg-[#7F77DD] py-3 font-semibold text-white transition-colors hover:bg-[#6d65cc]"
          >
            🤖 Analyze with AI
          </button>
        </>
      )}

      {selectedPlayer && !loadingStats && seasonStats === null && (
        <>
          <h2 className="mb-1 mt-8 text-xl font-bold text-white">
            {selectedPlayer.first_name} {selectedPlayer.last_name}
          </h2>
          <p className="mb-6 text-sm text-gray-400">
            {selectedPlayer.team?.full_name ?? "—"} · {selectedPlayer.position}
          </p>
          <p className="italic text-gray-400">
            No 2024-25 season data available for this player.
          </p>
        </>
      )}
    </div>
  );
}
