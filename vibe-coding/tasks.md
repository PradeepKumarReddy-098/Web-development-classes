# Quiz Master: Tasks

Small steps, done in order. Each task ends with a **Check**: something you can see in the browser to confirm it works before moving on. See [plan.md](plan.md) for the overall approach.

## Part A: HTML structure

1. **Create `index.html` skeleton.** Add doctype, `<meta charset>`, the viewport meta tag and a `<title>`. Link `style.css`, then `questions.js` and `script.js` (in that order, at the end of `<body>`).
   **Check:** the page opens with no errors in the DevTools console.

2. **Add the start screen.** `<section id="start-screen">` containing the title, `High score: <span id="start-high-score">0</span>` and `<button id="start-btn">Start Quiz</button>`.
   **Check:** the title, high score and button are visible.

3. **Add the question screen.** `<section id="question-screen" class="hidden">` containing the counter (`<span id="question-number">`), the timer (`<span id="timer">`), the question text (`<h2 id="question-text">`) and a `<div id="answers">` holding 4 buttons with the class `answer-btn`.
   **Check:** temporarily remove `hidden` and confirm all the pieces appear.

4. **Add the result screen.** `<section id="result-screen" class="hidden">` containing the final score (`<span id="final-score">`), the high score (`<span id="result-high-score">`), a new-record message (`<p id="new-record" class="hidden">`) and `<button id="play-again-btn">Play Again</button>`.
   **Check:** temporarily remove `hidden` and confirm it appears.

## Part B: Basic styles

5. **Add base CSS.** Set `box-sizing: border-box`, a font, and the `.hidden { display: none; }` rule. Add a centred container with `max-width: 600px; margin: 0 auto; padding: 1rem;`.
   **Check:** only the start screen is visible.

6. **Style the answer buttons.** Make them full width and at least 44px tall, with spacing between them. Add the `.correct` (green) and `.wrong` (red) classes, plus a style for `button:disabled`.
   **Check:** add `correct` to one button by hand in DevTools and confirm it turns green.

## Part C: Question data

7. **Write `questions.js`.** Create a `questions` array with 10 objects, each with `question`, `answers` (4 strings) and `correct` (index 0–3).
   **Check:** type `questions.length` in the console and confirm it shows `10`.

## Part D: Game logic (`script.js`)

8. **Get DOM elements and declare state.** Use `document.getElementById` for every element you need. Declare `currentIndex`, `score`, `timeLeft`, `timerId` and `answered`.
   **Check:** no console errors.

9. **Write `showScreen(id)`.** It adds `hidden` to all three sections, then removes it from the one with the given id.
   **Check:** run `showScreen("result-screen")` in the console and confirm the result screen appears.

10. **Load the high score on page load.** Write `getHighScore()`, which returns `Number(localStorage.getItem("quizMasterHighScore")) || 0`. Show the value in `#start-high-score`.
    **Check:** run `localStorage.setItem("quizMasterHighScore", 7)`, refresh, and confirm the start screen shows 7. Then clear it.

11. **Write `startQuiz()`.** Reset `currentIndex` and `score` to 0, call `showScreen("question-screen")`, then call `showQuestion()`. Connect it to the Start button with `addEventListener("click", ...)`.
    **Check:** clicking Start switches to the question screen.

12. **Write `showQuestion()`.** Set `answered = false`. Fill in "1/10", the question text and the 4 button labels. Remove `correct`, `wrong` and `disabled` from every button.
    **Check:** Start shows question 1 with its 4 answers.

13. **Write the timer.** `startTimer()` first calls `clearInterval(timerId)`, then sets `timeLeft = 15`, shows it, and starts a `setInterval` that lowers `timeLeft` by 1 each second and updates the display. When it reaches 0, it calls `handleTimeout()`. Call `startTimer()` at the end of `showQuestion()`.
    **Check:** the timer counts 15 → 0 and does not go negative.

14. **Write `handleAnswer(index)`.** If `answered` is true, return at once. Otherwise set `answered = true`, call `clearInterval(timerId)`, and add 1 to `score` if `index === correct`. Add a click listener to each answer button that calls it with that button's index.
    **Check:** log `score` to the console after clicking and confirm it only goes up for correct answers.

15. **Show the feedback colours.** Write `revealAnswer(clickedIndex)`. Add `correct` to the right button. If the clicked one is wrong, add `wrong` to it. Disable all 4 buttons. Call it from `handleAnswer`.
    **Check:** a wrong click shows red on the clicked button and green on the right one.

16. **Write `handleTimeout()`.** If `answered` is true, return. Otherwise set `answered = true`, stop the timer, and call `revealAnswer(-1)` so only the correct answer turns green. The score does not change.
    **Check:** wait 15 seconds without clicking and confirm the right answer turns green.

17. **Move to the next question.** At the end of both `handleAnswer` and `handleTimeout`, call `setTimeout(nextQuestion, 1000)`. `nextQuestion()` adds 1 to `currentIndex`. If questions remain, it calls `showQuestion()`; otherwise it calls `endQuiz()`.
    **Check:** the next question appears about 1 second after answering, and the counter goes up to 10/10.

18. **Write `endQuiz()`.** Stop the timer. If `score` is higher than `getHighScore()`, save it to localStorage and show `#new-record`. Fill in `#final-score` and `#result-high-score`, then call `showScreen("result-screen")`.
    **Check:** after question 10 the result screen shows the correct score.

19. **Hook up Play Again.** The button calls `startQuiz()`. Also make `startQuiz()` hide `#new-record` again, and update `#start-high-score` whenever the high score changes.
    **Check:** Play Again starts a fresh quiz at 1/10 with the score at 0 and the timer at 15.

## Part E: Mobile and polish

20. **Check the 375px layout.** In DevTools device mode, set the width to 375px. Fix anything that overflows sideways or is too small to tap (font sizes, padding, long question text wrapping).
    **Check:** no horizontal scrollbar, and all buttons are easy to tap.

21. **Make the header row look tidy.** Put the "3/10" counter and the timer on one line (flexbox with `justify-content: space-between`). Optionally turn the timer red for the last 5 seconds.
    **Check:** it looks right at both 375px and desktop width.

## Part F: Test against the acceptance criteria

22. **Run through every criterion in spec.md and tick it off:**
    - [ ] Click Start: question 1 appears and the timer shows 15
    - [ ] Double-click or quickly click two different answers: the score goes up at most once and only one button turns red
    - [ ] Answer exactly N questions right (for example 6): the result screen shows N
    - [ ] Get a new high score, refresh the page: the start screen still shows it
    - [ ] At 375px wide: everything fits and works
    - [ ] Extra: click an answer at the very last second: no double scoring and no skipped question
    - [ ] Extra: Play Again 3 times in a row: the timer still counts down at normal speed (this proves old timers are cleared)
