import { useMemo, useState } from 'react'
import { FiSearch } from 'react-icons/fi'
import { useQuiz } from '../context/QuizContext.jsx'
import { CATEGORIES } from '../data/questions.js'
import LeaderboardTable from '../components/LeaderboardTable.jsx'

export default function Leaderboard() {
  const { leaderboard } = useQuiz()
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')

  const filtered = useMemo(() => {
    return leaderboard
      .filter((e) => (category === 'all' ? true : e.category.toLowerCase() === category.toLowerCase()))
      .filter((e) => e.name.toLowerCase().includes(search.toLowerCase()))
      .sort((a, b) => b.percentage - a.percentage)
  }, [leaderboard, search, category])

  return (
    <div className="page-container fade-in">
      <div className="mb-4">
        <h2 className="mb-1">Leaderboard</h2>
        <p style={{ color: 'var(--text-muted)' }}>Top performers across every category.</p>
      </div>

      <div className="d-flex flex-wrap gap-2 mb-3">
        <div className="d-flex align-items-center gap-2 glass-panel px-3" style={{ borderRadius: 12, flex: '1 1 220px' }}>
          <FiSearch style={{ color: 'var(--text-muted)' }} />
          <input
            className="form-control border-0 bg-transparent shadow-none"
            placeholder="Search student name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select
          className="form-select glass-panel border-0"
          style={{ maxWidth: 200, borderRadius: 12 }}
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="all">All Categories</option>
          {CATEGORIES.map((c) => (
            <option key={c.id} value={c.name}>{c.name}</option>
          ))}
        </select>
      </div>

      <LeaderboardTable entries={filtered} />
    </div>
  )
}
