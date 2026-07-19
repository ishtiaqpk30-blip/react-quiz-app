const LETTERS = ['A', 'B', 'C', 'D']

export default function OptionButton({ index, text, state, onClick, disabled }) {
  // state: 'idle' | 'selected' | 'correct' | 'wrong'
  const classes = ['option-btn']
  if (state === 'selected') classes.push('selected')
  if (state === 'correct') classes.push('correct')
  if (state === 'wrong') classes.push('wrong')

  return (
    <button type="button" className={classes.join(' ')} onClick={onClick} disabled={disabled}>
      <span className="opt-letter">{LETTERS[index]}</span>
      <span>{text}</span>
    </button>
  )
}
