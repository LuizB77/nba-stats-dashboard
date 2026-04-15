export default function StatCard({ label, value, unit }) {
  return (
    <div className="rounded-xl border border-[#2a2d3e] bg-[#1a1d2e] px-5 py-4">
      <div className="mb-1 text-[13px] uppercase tracking-wide text-gray-400">
        {label}
      </div>
      <div className="text-[24px] font-bold text-white">
        {value}
        {unit != null && unit !== "" && (
          <span className="ml-1 text-sm font-normal text-gray-400">{unit}</span>
        )}
      </div>
    </div>
  );
}
