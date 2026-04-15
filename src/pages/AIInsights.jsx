import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { getPlayerInsight } from "../utils/claudeApi";

export default function AIInsights() {
  const location = useLocation();
  const [statsInput, setStatsInput] = useState("");
  const [insight, setInsight] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleAnalyze(overrideInput) {
    const input = overrideInput ?? statsInput;
    if (!input.trim()) {
      setError("Please enter some stats first.");
      return;
    }
    setError("");
    setInsight("");
    setLoading(true);
    try {
      const result = await getPlayerInsight(input);
      setInsight(result);
    } catch {
      setError("Failed to get insight. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (location.state?.statsInput) {
      setStatsInput(location.state.statsInput);
      // Auto-trigger analysis
      handleAnalyze(location.state.statsInput);
    }
  }, [location.state]);

  return (
    <div className="mx-auto max-w-3xl px-6 py-10">
      <h1 className="mb-1 text-2xl font-bold text-white">AI Insights</h1>
      <p className="mb-8 text-sm text-gray-400">
        Paste any player&apos;s stats and get a 3-sentence analyst breakdown
        powered by Claude
      </p>

      <div>
        <label className="mb-2 block text-sm text-gray-400">Player Stats</label>
        <textarea
          value={statsInput}
          onChange={(e) => setStatsInput(e.target.value)}
          placeholder='e.g. LeBron James | LAL | F | PPG: 25.4, APG: 8.1, RPG: 7.3, FG%: 51.2%, 3P%: 36.0%'
          className="h-28 w-full resize-none rounded-xl border border-[#2a2d3e] bg-[#1a1d2e] px-4 py-3 text-sm text-white placeholder-gray-500 focus:border-[#7F77DD] focus:outline-none"
        />
        <button
          type="button"
          onClick={() => handleAnalyze()}
          disabled={loading}
          className="mt-3 rounded-xl bg-[#7F77DD] px-6 py-3 font-semibold text-white hover:bg-[#6d65cc] disabled:opacity-70"
        >
          {loading ? "Analyzing..." : "Analyze"}
        </button>
      </div>

      {loading && (
        <div className="mt-6 rounded-xl border border-[#2a2d3e] bg-[#1a1d2e] p-6">
          <div className="mb-3 h-3 w-full animate-pulse rounded bg-[#2a2d3e]" />
          <div className="mb-3 h-3 w-full animate-pulse rounded bg-[#2a2d3e]" />
          <div className="h-3 w-full animate-pulse rounded bg-[#2a2d3e]" />
        </div>
      )}

      {insight && (
        <div className="mt-6 rounded-xl border border-[#7F77DD] bg-[#1a1d2e] p-6">
          <div className="mb-3 text-xs uppercase tracking-wide text-[#7F77DD]">
            🏀 AI Analysis
          </div>
          <p className="text-sm leading-relaxed text-white">{insight}</p>
        </div>
      )}

      {error && <p className="mt-4 text-sm text-red-400">{error}</p>}
    </div>
  );
}
