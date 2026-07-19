import { FiArrowRight } from 'react-icons/fi'

const ICONS = {
  html5: '</>',
  css3: '#',
  js: 'JS',
  bootstrap: 'B',
  react: '\u269B',
}

export default function QuizCard({ category, questionCount, onStart }) {
  return (
    <div className="glass-card category-card hoverable fade-in" onClick={onStart} role="button" tabIndex={0}>
      <div className="icon-wrap" style={{ background: category.color }}>
        {ICONS[category.icon] || category.name[0]}
      </div>
      <h4 className="mb-1">{category.name}</h4>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', minHeight: 40 }}>{category.description}</p>
      <div className="d-flex justify-content-between align-items-center mt-3">
        <span className="mono" style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{questionCount} questions</span>
        <span style={{ color: category.color }}><FiArrowRight /></span>
      </div>
    </div>
  )
}
