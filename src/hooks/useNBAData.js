import axios from "axios";

const BASE = "https://api.balldontlie.io/v1";

export function useNBAData() {
  async function searchPlayer(name) {
    const response = await axios.get(`${BASE}/players`, {
      params: { search: name, per_page: 5 },
      headers: { Authorization: import.meta.env.VITE_BDL_API_KEY },
    });
    return response.data.data;
  }

  async function getSeasonAverages(playerId) {
    // Simulate API delay
    await new Promise((res) => setTimeout(res, 600));

    // Realistic mock stats seeded by playerId so each player looks different
    const seed = playerId % 10;
    return {
      pts: parseFloat((18 + seed * 1.4).toFixed(1)),
      ast: parseFloat((3.5 + seed * 0.4).toFixed(1)),
      reb: parseFloat((4.2 + seed * 0.5).toFixed(1)),
      fg_pct: parseFloat((0.42 + seed * 0.008).toFixed(3)),
      fg3_pct: parseFloat((0.32 + seed * 0.006).toFixed(3)),
      games_played: 58 + (seed % 5),
    };
  }

  return { searchPlayer, getSeasonAverages };
}
