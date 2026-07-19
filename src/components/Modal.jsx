export default function Modal({ open, title, children, onClose, actions }) {
  if (!open) return null
  return (
    <div className="quiz-modal-backdrop" onClick={onClose}>
      <div className="quiz-modal glass-panel fade-in" onClick={(e) => e.stopPropagation()}>
        {title && <h4 className="mb-3">{title}</h4>}
        <div className="mb-3">{children}</div>
        {actions && <div className="d-flex gap-2 justify-content-end">{actions}</div>}
      </div>
    </div>
  )
}
