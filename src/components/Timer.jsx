export default function Timer({ remaining, percent, urgent }) {
  return (
    <div className={`integrity-ring${urgent ? ' urgent' : ''}`} style={{ '--pct': percent }}>
      <span className="ring-value">{remaining}</span>
    </div>
  )
}
