import EmptyState from './EmptyState.jsx'

const MEDALS = ['\ud83e\udd47', '\ud83e\udd48', '\ud83e\udd49']

export default function LeaderboardTable({ entries }) {
  if (!entries.length) {
    return <EmptyState icon="\ud83c\udfc6" title="No attempts yet" subtitle="Complete a quiz to appear on the leaderboard." />
  }

  return (
    <div className="glass-card p-3 p-md-4">
      <div className="table-responsive">
        <table className="table leaderboard-table mb-0">
          <thead>
            <tr>
              <th>Rank</th>
              <th>Student</th>
              <th className="d-none d-md-table-cell">Email</th>
              <th>Category</th>
              <th>Score</th>
              <th>%</th>
              <th className="d-none d-md-table-cell">Date</th>
            </tr>
          </thead>
          <tbody>
            {entries.map((e, idx) => (
              <tr key={e.id} className={idx < 3 ? 'top-rank' : ''}>
                <td>{idx < 3 ? <span className="rank-medal">{MEDALS[idx]}</span> : `#${idx + 1}`}</td>
                <td>{e.name}</td>
                <td className="d-none d-md-table-cell text-muted">{e.email}</td>
                <td className="text-capitalize">{e.category}</td>
                <td className="mono">{e.score}/{e.total}</td>
                <td className="mono">{e.percentage}%</td>
                <td className="d-none d-md-table-cell text-muted">{new Date(e.date).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
