export default function ScoreCard({ label, value, accent }) {
  return (
    <div className="glass-card stat-card">
      <div className="stat-value" style={accent ? { color: accent } : undefined}>{value}</div>
      <div className="stat-label">{label}</div>
    </div>
  )
}
