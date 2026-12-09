# Quiz Master: Plan

Based on [spec.md](spec.md). Plain HTML, CSS and vanilla JS: no libraries, no build step. Open `index.html` in a browser to run it.

## File structure

```
vibe-coding/
├── spec.md          # the requirements (already exists)
├── plan.md          # this file
├── tasks.md         # step-by-step task list
├── index.html       # all three screens as <section> elements
├── style.css        # layout, colours, mobile-first styles
├── questions.js     # the question data (array of objects)
└── script.js        # game logic: screens, timer, scoring, high score
```

Why split `questions.js` from `script.js`: the questions are data, not logic. Keeping them apart means you can edit or add questions without touching the game code.

## Approach

### 1. One page, three screens

`index.html` holds all three screens at once:

- `#start-screen`: title, high score, Start Quiz button
- `#question-screen`: "3/10" counter, timer, question text, 4 answer buttons
- `#result-screen`: final score, high score, Play Again button

Only one is visible at a time. A `.hidden` class (`display: none`) is added to the other two. A single function `showScreen(id)` handles the switching.

### 2. Question data

`questions.js` defines one array:

```js
const questions = [
  { question: "What is 2 + 2?", answers: ["3", "4", "5", "22"], correct: 1 },
  // ... 10 in total
];
```

`correct` is the index (0–3) of the right answer in `answers`.

### 3. Game state

A few variables at the top of `script.js` keep track of the game:

| Variable | Purpose |
| --- | --- |
| `currentIndex` | which question we are on (0–9) |
| `score` | number of correct answers |
| `timeLeft` | seconds remaining for this question |
| `timerId` | id from `setInterval`, so it can be stopped |
| `answered` | `true` once this question has been answered: the lock |

### 4. Flow

```
Start click → startQuiz()  → reset state → showQuestion()
showQuestion()             → fill in text and buttons → startTimer()
answer click               → handleAnswer(i)
timer hits 0               → handleTimeout()
handleAnswer / Timeout     → lock, stop timer, colour buttons, wait 1s → nextQuestion()
nextQuestion()             → more questions? showQuestion() : endQuiz()
endQuiz()                  → update high score → show result screen
Play Again click           → startQuiz()
```

### 5. Key rules and how they are met

- **Only the first click counts.** `handleAnswer` returns at once if `answered` is already `true`. The buttons are also disabled after the first click. The timeout checks the same flag, so a click and a timeout can never both count.
- **Timer.** `setInterval` runs every 1000 ms and lowers `timeLeft`. The timer is always cleared with `clearInterval` before a new one starts, so two timers can never run at once (a common bug).
- **Green and red.** CSS classes `.correct` (green) and `.wrong` (red). The correct button always gets `.correct`. The clicked button gets `.wrong` if it was wrong.
- **1-second delay.** `setTimeout(nextQuestion, 1000)` after an answer or timeout.
- **High score.** Stored in `localStorage` under the key `quizMasterHighScore`. Read it with `Number(localStorage.getItem(...)) || 0`, so a missing value becomes 0. Save it only when the new score is higher.

### 6. Mobile layout (375px)

- `<meta name="viewport" content="width=device-width, initial-scale=1">` in the HTML
- Mobile-first CSS: answer buttons stacked full-width, at least 44px tall so they are easy to tap
- Container uses `max-width` (about 600px) and `margin: 0 auto`, so it also looks right on desktop
- Use `rem` and `%` instead of fixed pixel widths, so nothing overflows horizontally

### 7. Testing

Manual testing in the browser, one check per acceptance criterion (see the last task in [tasks.md](tasks.md)). Use DevTools device mode set to 375px wide for the phone check.

## Decisions

The spec left these open. They were settled before building:

1. **Questions:** 10 general-knowledge questions written by hand, always shown in the same order. No shuffling.
2. **Scoring:** 1 point per correct answer, so the score is out of 10. No speed bonus.
3. **When time runs out:** the correct answer is shown in green, then the next question appears after 1 second, just as after a wrong click.
4. **Timer display:** a number counting down from 15. No progress bar.
5. **New high score:** the result screen shows a short "New high score!" message when the record is beaten.
