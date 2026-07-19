import OptionButton from './OptionButton.jsx'

export default function QuestionCard({ question, selected, revealed, onSelect }) {
  const diffClass = `badge-diff-${(question.difficulty || 'easy').toLowerCase()}`

  return (
    <div className="glass-card p-4 fade-in" key={question.id}>
      <div className="d-flex justify-content-between align-items-start mb-3 gap-2">
        <span className={`badge-diff ${diffClass}`}>{question.difficulty}</span>
        <span className="text-uppercase mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)', letterSpacing: '0.06em' }}>
          {question.category}
        </span>
      </div>
      <h4 className="mb-4" style={{ lineHeight: 1.4 }}>{question.question}</h4>
      <div className="d-flex flex-column gap-3">
        {question.options.map((opt, idx) => {
          let state = 'idle'
          if (revealed) {
            if (idx === question.correctAnswer) state = 'correct'
            else if (idx === selected) state = 'wrong'
          } else if (selected === idx) {
            state = 'selected'
          }
          return (
            <OptionButton
              key={idx}
              index={idx}
              text={opt}
              state={state}
              disabled={revealed}
              onClick={() => onSelect(idx)}
            />
          )
        })}
      </div>
    </div>
  )
}
