import { useEffect, useMemo, useRef, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import { FiCheckCircle } from 'react-icons/fi'
import { getCategoryMeta, getQuestionsForCategory } from '../data/questions.js'
import { shuffleArray, generateId, computeGrade, isPassing, motivationalMessage, formatSeconds } from '../utils/helpers.js'
import { STORAGE_KEYS, setItem } from '../utils/storage.js'
import { useTimer } from '../hooks/useTimer.js'
import { useAuth } from '../context/AuthContext.jsx'
import { useQuiz } from '../context/QuizContext.jsx'
import QuestionCard from '../components/QuestionCard.jsx'
import ProgressBar from '../components/ProgressBar.jsx'
import Timer from '../components/Timer.jsx'
import EmptyState from '../components/EmptyState.jsx'
import { playCorrect, playWrong } from '../utils/sound.js'

const SECONDS_PER_QUESTION = 15

function buildShuffledQuestions(categoryId) {
  const base = getQuestionsForCategory(categoryId)
  const shuffledQuestions = shuffleArray(base)
  return shuffledQuestions.map((q) => {
    const correctText = q.options[q.correctAnswer]
    const shuffledOptions = shuffleArray(q.options)
    return {
      ...q,
      options: shuffledOptions,
      correctAnswer: shuffledOptions.indexOf(correctText),
    }
  })
}

export default function QuizScreen() {
  const { categoryId } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const { addLeaderboardEntry } = useQuiz()
  const category = getCategoryMeta(categoryId)

  const [questions] = useState(() => buildShuffledQuestions(categoryId))
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selected, setSelected] = useState(null)
  const [revealed, setRevealed] = useState(false)
  const [answers, setAnswers] = useState([])
  const startTimeRef = useRef(Date.now())
  const advanceTimeoutRef = useRef(null)

  const currentQuestion = questions[currentIndex]
  const isLast = currentIndex === questions.length - 1

  const finishQuiz = useMemo(
    () => (finalAnswers) => {
      const correct = finalAnswers.filter((a) => a.isCorrect).length
      const wrong = finalAnswers.filter((a) => !a.isCorrect && !a.skipped).length
      const skipped = finalAnswers.filter((a) => a.skipped).length
      const total = finalAnswers.length
      const percentage = total > 0 ? Math.round((correct / total) * 100) : 0
      const timeTakenMs = Date.now() - startTimeRef.current

      const result = {
        category: categoryId,
        categoryName: category?.name || categoryId,
        total,
        correct,
        wrong,
        skipped,
        percentage,
        grade: computeGrade(percentage),
        passed: isPassing(percentage),
        message: motivationalMessage(percentage),
        timeTakenLabel: formatSeconds(timeTakenMs / 1000),
        date: new Date().toISOString(),
      }

      setItem(STORAGE_KEYS.LAST_RESULT, result)
      addLeaderboardEntry({
        id: generateId('entry'),
        name: user?.name || 'Guest',
        email: user?.email || 'guest',
        category: category?.name || categoryId,
        score: correct,
        total,
        percentage,
        date: result.date,
      })

      navigate('/result', { state: { result }, replace: true })
    },
    [addLeaderboardEntry, categoryId, category, navigate, user]
  )

  function goNext(answerRecord) {
    const nextAnswers = [...answers, answerRecord]
    setAnswers(nextAnswers)
    if (isLast) {
      finishQuiz(nextAnswers)
      return
    }
    setCurrentIndex((i) => i + 1)
    setSelected(null)
    setRevealed(false)
  }

  function handleExpire() {
    if (revealed) return
    const record = { questionId: currentQuestion.id, selected: null, isCorrect: false, skipped: true }
    setRevealed(true)
    advanceTimeoutRef.current = setTimeout(() => goNext(record), 900)
  }

  const { remaining, percentRemaining, isUrgent } = useTimer({
    seconds: SECONDS_PER_QUESTION,
    onExpire: handleExpire,
    resetKey: currentIndex,
    paused: revealed,
  })

  function handleSelect(idx) {
    if (revealed) return
    const isCorrect = idx === currentQuestion.correctAnswer
    setSelected(idx)
    setRevealed(true)
    isCorrect ? playCorrect() : playWrong()
    const record = { questionId: currentQuestion.id, selected: idx, isCorrect, skipped: false }
    advanceTimeoutRef.current = setTimeout(() => goNext(record), 900)
  }

  function handleSubmitEarly() {
    const remainingSkipped = questions.slice(currentIndex + (revealed ? 1 : 0)).map((q) => ({
      questionId: q.id,
      selected: null,
      isCorrect: false,
      skipped: true,
    }))
    const currentRecord = revealed
      ? []
      : [{ questionId: currentQuestion.id, selected, isCorrect: selected === currentQuestion.correctAnswer, skipped: selected === null }]
    finishQuiz([...answers, ...currentRecord, ...remainingSkipped])
    toast.info('Quiz submitted early.')
  }

  useEffect(() => () => clearTimeout(advanceTimeoutRef.current), [])

  if (!category || !currentQuestion) {
    return (
      <div className="page-container">
        <EmptyState
          title="Quiz unavailable"
          subtitle="This category has no questions configured."
          action={<Link to="/categories" className="btn-quiz btn-quiz-primary">Back to Categories</Link>}
        />
      </div>
    )
  }

  return (
    <div className="page-container fade-in" style={{ maxWidth: 760 }}>
      <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-3">
        <div style={{ flex: 1, minWidth: 220 }}>
          <ProgressBar current={currentIndex + 1} total={questions.length} />
        </div>
        <Timer remaining={remaining} percent={percentRemaining} urgent={isUrgent} />
      </div>

      <div className="d-flex justify-content-between align-items-center mb-3">
        <div className="d-flex align-items-center gap-2 mono" style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          <FiCheckCircle style={{ color: 'var(--success)' }} />
          Score: {answers.filter((a) => a.isCorrect).length}
        </div>
        <button className="btn-quiz btn-quiz-ghost" style={{ padding: '8px 16px', fontSize: '0.85rem' }} onClick={handleSubmitEarly}>
          Submit Quiz
        </button>
      </div>

      <QuestionCard
        question={currentQuestion}
        selected={selected}
        revealed={revealed}
        onSelect={handleSelect}
      />
    </div>
  )
}
