function numOrZero(v) {
  if (v == null) return 0;
  return Number(v);
}

function pctChartValue(v) {
  if (v == null) return 0;
  return Math.round(v * 100 * 10) / 10;
}

export function formatPlayerStats(_player, seasonStats) {
  if (!seasonStats) {
    return [
      { stat: "PPG", value: 0 },
      { stat: "APG", value: 0 },
      { stat: "RPG", value: 0 },
      { stat: "FG%", value: 0 },
      { stat: "3P%", value: 0 },
    ];
  }
  return [
    { stat: "PPG", value: numOrZero(seasonStats.pts) },
    { stat: "APG", value: numOrZero(seasonStats.ast) },
    { stat: "RPG", value: numOrZero(seasonStats.reb) },
    { stat: "FG%", value: pctChartValue(seasonStats.fg_pct) },
    { stat: "3P%", value: pctChartValue(seasonStats.fg3_pct) },
  ];
}

function cardValue(raw, formatter) {
  if (raw == null) return "N/A";
  return formatter(raw);
}

export function formatPlayerCards(seasonStats) {
  if (!seasonStats) {
    return [
      { label: "PPG", value: "N/A", unit: "pts" },
      { label: "APG", value: "N/A", unit: "ast" },
      { label: "RPG", value: "N/A", unit: "reb" },
      { label: "FG%", value: "N/A", unit: "%" },
      { label: "3P%", value: "N/A", unit: "%" },
    ];
  }

  return [
    {
      label: "PPG",
      value: cardValue(seasonStats.pts, (v) => v),
      unit: "pts",
    },
    {
      label: "APG",
      value: cardValue(seasonStats.ast, (v) => v),
      unit: "ast",
    },
    {
      label: "RPG",
      value: cardValue(seasonStats.reb, (v) => v),
      unit: "reb",
    },
    {
      label: "FG%",
      value: cardValue(seasonStats.fg_pct, (v) => (v * 100).toFixed(1)),
      unit: "%",
    },
    {
      label: "3P%",
      value: cardValue(seasonStats.fg3_pct, (v) => (v * 100).toFixed(1)),
      unit: "%",
    },
  ];
}
