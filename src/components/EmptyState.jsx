export default function EmptyState({ icon, title, subtitle, action }) {
  return (
    <div className="empty-state fade-in">
      {icon && <div style={{ fontSize: '2.4rem', marginBottom: 12 }}>{icon}</div>}
      <h4>{title}</h4>
      {subtitle && <p className="mb-3">{subtitle}</p>}
      {action}
    </div>
  )
}
