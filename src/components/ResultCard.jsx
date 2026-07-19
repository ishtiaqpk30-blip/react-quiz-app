import ScoreCard from './ScoreCard.jsx'

export default function ResultCard({ result }) {
  const passed = result.percentage >= 50
  return (
    <div className="glass-card p-4 p-md-5 text-center fade-in">
      <div
        className="mono fw-bold mx-auto mb-3"
        style={{
          width: 120,
          height: 120,
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '2rem',
          background: passed ? 'rgba(36,166,109,0.12)' : 'rgba(229,72,77,0.12)',
          color: passed ? 'var(--success)' : 'var(--danger)',
          border: `3px solid ${passed ? 'var(--success)' : 'var(--danger)'}`,
        }}
      >
        {result.percentage}%
      </div>
      <h2 className="mb-1">{result.grade} · {passed ? 'Passed' : 'Not Passed'}</h2>
      <p style={{ color: 'var(--text-muted)', maxWidth: 460, margin: '0 auto' }}>{result.message}</p>

      <div className="row g-3 mt-4 text-start">
        <div className="col-6 col-md-3"><ScoreCard label="Correct" value={result.correct} accent="var(--success)" /></div>
        <div className="col-6 col-md-3"><ScoreCard label="Wrong" value={result.wrong} accent="var(--danger)" /></div>
        <div className="col-6 col-md-3"><ScoreCard label="Skipped" value={result.skipped} /></div>
        <div className="col-6 col-md-3"><ScoreCard label="Time Taken" value={result.timeTakenLabel} /></div>
      </div>
    </div>
  )
}
