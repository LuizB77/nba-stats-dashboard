import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export default function PlayerChart({ data, title }) {
  return (
    <div className="rounded-xl border border-[#2a2d3e] bg-[#1a1d2e] p-5">
      <div className="mb-4 text-sm uppercase tracking-wide text-gray-400">
        {title}
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data}>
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
          <Bar dataKey="value" fill="#7F77DD" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
