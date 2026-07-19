// Local question bank — no network calls required. Each category has a mix
// of easy/medium/hard questions used across Categories, Instructions,
// QuizScreen and Result pages.

export const CATEGORIES = [
  { id: 'html', name: 'HTML', icon: 'html5', color: '#e5484d', description: 'Structure & semantics of the web.' },
  { id: 'css', name: 'CSS', icon: 'css3', color: '#2f6fe4', description: 'Styling, layout & animation.' },
  { id: 'javascript', name: 'JavaScript', icon: 'js', color: '#f2b705', description: 'Logic that powers the browser.' },
  { id: 'bootstrap', name: 'Bootstrap', icon: 'bootstrap', color: '#7952b3', description: 'Component-driven responsive design.' },
  { id: 'react', name: 'React', icon: 'react', color: '#24a6c9', description: 'Component-based UI library.' },
]

export const QUESTION_BANK = {
  html: [
    { question: 'Which tag is used to define the main heading of an HTML document?', options: ['<head>', '<h1>', '<title>', '<header>'], correctAnswer: 1, difficulty: 'Easy' },
    { question: 'Which attribute specifies an alternate text for an image?', options: ['title', 'alt', 'src', 'longdesc'], correctAnswer: 1, difficulty: 'Easy' },
    { question: 'What does semantic HTML primarily improve?', options: ['File size', 'Accessibility & meaning', 'CSS specificity', 'Browser speed only'], correctAnswer: 1, difficulty: 'Medium' },
    { question: 'Which element is used to embed a scalable vector graphic directly in a page?', options: ['<canvas>', '<img>', '<svg>', '<vector>'], correctAnswer: 2, difficulty: 'Medium' },
    { question: 'What is the correct doctype declaration for HTML5?', options: ['<!DOCTYPE html5>', '<!DOCTYPE HTML PUBLIC>', '<!DOCTYPE html>', '<html5>'], correctAnswer: 2, difficulty: 'Easy' },
    { question: 'Which input type restricts the field to a valid email format?', options: ['type="mail"', 'type="text"', 'type="email"', 'type="validate"'], correctAnswer: 2, difficulty: 'Easy' },
    { question: 'Which HTML5 element groups navigation links together semantically?', options: ['<nav>', '<section>', '<links>', '<group>'], correctAnswer: 0, difficulty: 'Medium' },
    { question: 'What is the purpose of the `defer` attribute on a <script> tag?', options: ['Blocks parsing entirely', 'Runs the script before HTML loads', 'Delays script execution until HTML parsing completes', 'Disables the script'], correctAnswer: 2, difficulty: 'Hard' },
  ],
  css: [
    { question: 'Which property controls the space between an element\u2019s border and its content?', options: ['margin', 'padding', 'spacing', 'gap'], correctAnswer: 1, difficulty: 'Easy' },
    { question: 'Which display value creates a flex container?', options: ['display: block', 'display: flex', 'display: inline', 'display: grid-row'], correctAnswer: 1, difficulty: 'Easy' },
    { question: 'What does the `z-index` property control?', options: ['Element width', 'Stacking order', 'Font weight', 'Color contrast'], correctAnswer: 1, difficulty: 'Medium' },
    { question: 'Which unit is relative to the root element\u2019s font size?', options: ['em', 'rem', 'vh', '%'], correctAnswer: 1, difficulty: 'Medium' },
    { question: 'Which CSS feature allows smoothly changing property values over time?', options: ['@keyframes / transition', '@media', '@supports', '@font-face'], correctAnswer: 0, difficulty: 'Medium' },
    { question: 'What does `backdrop-filter: blur(10px)` create, the effect used across this app\u2019s glass cards?', options: ['A drop shadow', 'A frosted-glass blur behind an element', 'A color filter on text', 'A border animation'], correctAnswer: 1, difficulty: 'Hard' },
    { question: 'Which selector targets the first child of its parent?', options: [':first-of-type', ':first-child', ':nth(1)', ':before'], correctAnswer: 1, difficulty: 'Medium' },
    { question: 'What is the default value of the `position` property?', options: ['relative', 'fixed', 'static', 'absolute'], correctAnswer: 2, difficulty: 'Easy' },
  ],
  javascript: [
    { question: 'Which keyword declares a block-scoped variable that can be reassigned?', options: ['var', 'let', 'const', 'static'], correctAnswer: 1, difficulty: 'Easy' },
    { question: 'What does `===` check that `==` does not?', options: ['Nothing extra', 'Type and value equality', 'Only value equality', 'Reference equality only'], correctAnswer: 1, difficulty: 'Easy' },
    { question: 'Which method converts a JSON string into a JavaScript object?', options: ['JSON.stringify()', 'JSON.parse()', 'Object.toJSON()', 'JSON.convert()'], correctAnswer: 1, difficulty: 'Easy' },
    { question: 'What is a closure in JavaScript?', options: ['A loop that never ends', 'A function bundled with its lexical scope', 'A type of array', 'A CSS animation'], correctAnswer: 1, difficulty: 'Hard' },
    { question: 'Which array method returns a new array with each element transformed?', options: ['forEach', 'map', 'filter', 'reduce'], correctAnswer: 1, difficulty: 'Medium' },
    { question: 'What does the `async` keyword do to a function?', options: ['Makes it run twice', 'Makes it always return a Promise', 'Blocks the event loop', 'Disables errors'], correctAnswer: 1, difficulty: 'Medium' },
    { question: 'Which of these is NOT a JavaScript primitive type?', options: ['string', 'boolean', 'object', 'number'], correctAnswer: 2, difficulty: 'Medium' },
    { question: 'What does `Array.prototype.reduce` fundamentally do?', options: ['Sorts an array', 'Accumulates array values into a single result', 'Removes duplicates', 'Reverses an array'], correctAnswer: 1, difficulty: 'Hard' },
  ],
  bootstrap: [
    { question: 'How many columns does Bootstrap\u2019s default grid system use?', options: ['10', '12', '16', '24'], correctAnswer: 1, difficulty: 'Easy' },
    { question: 'Which class centers a container horizontally with responsive gutters?', options: ['.wrapper', '.container', '.center', '.grid'], correctAnswer: 1, difficulty: 'Easy' },
    { question: 'Which class creates a translucent overlay effect commonly paired with cards in Bootstrap 5?', options: ['.card-overlay', '.bg-glass', '.card-img-overlay', '.backdrop'], correctAnswer: 2, difficulty: 'Medium' },
    { question: 'Which breakpoint prefix targets medium and larger screens?', options: ['sm-', 'md-', 'mid-', 'm-'], correctAnswer: 1, difficulty: 'Easy' },
    { question: 'Which utility class quickly applies flexbox display?', options: ['.flexbox', '.d-flex', '.flex-on', '.row-flex'], correctAnswer: 1, difficulty: 'Medium' },
    { question: 'What is the purpose of Bootstrap\u2019s `.g-*` classes in the grid?', options: ['Set gutter spacing between columns', 'Set global font size', 'Toggle grid visibility', 'Set gradient backgrounds'], correctAnswer: 0, difficulty: 'Hard' },
    { question: 'Which component provides dismissible inline alerts?', options: ['.toast', '.alert', '.badge', '.modal'], correctAnswer: 1, difficulty: 'Easy' },
    { question: 'Bootstrap 5 dropped its dependency on which JavaScript library?', options: ['Lodash', 'jQuery', 'Axios', 'Popper'], correctAnswer: 1, difficulty: 'Medium' },
  ],
  react: [
    { question: 'Which hook lets a function component hold local state?', options: ['useEffect', 'useState', 'useRef', 'useMemo'], correctAnswer: 1, difficulty: 'Easy' },
    { question: 'What does `useEffect` primarily handle in a component?', options: ['Styling', 'Side effects & lifecycle events', 'Routing', 'Form validation only'], correctAnswer: 1, difficulty: 'Medium' },
    { question: 'What must a list of rendered elements have to avoid React warnings?', options: ['Inline styles', 'A unique `key` prop', 'A `ref`', 'A `className`'], correctAnswer: 1, difficulty: 'Easy' },
    { question: 'Which hook memoizes an expensive calculation between renders?', options: ['useCallback', 'useMemo', 'useReducer', 'useContext'], correctAnswer: 1, difficulty: 'Medium' },
    { question: 'What is the purpose of React Context?', options: ['Replace CSS', 'Share state without prop drilling', 'Handle routing', 'Manage local storage'], correctAnswer: 1, difficulty: 'Medium' },
    { question: 'In React Router, which component declares a single navigable path?', options: ['<Router>', '<Route>', '<Link>', '<Switch>'], correctAnswer: 1, difficulty: 'Easy' },
    { question: 'Why should state updates in React be treated as immutable?', options: ['Performance is irrelevant', 'React compares references to know what changed', 'It is required by JavaScript', 'It disables re-renders'], correctAnswer: 1, difficulty: 'Hard' },
    { question: 'What does `useCallback` return?', options: ['A memoized value', 'A memoized function reference', 'A ref object', 'A context provider'], correctAnswer: 1, difficulty: 'Hard' },
  ],
}

export function getQuestionsForCategory(categoryId) {
  const list = QUESTION_BANK[categoryId] || []
  return list.map((q, idx) => ({
    id: `${categoryId}_${idx}`,
    category: categoryId,
    ...q,
  }))
}

export function getCategoryMeta(categoryId) {
  return CATEGORIES.find((c) => c.id === categoryId)
}
