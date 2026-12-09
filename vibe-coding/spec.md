# Quiz Master: Specification

## Goal

A browser quiz game for students. Built with HTML, CSS and vanilla JS only.

## Screens

1. Start screen: title, high score, "Start Quiz" button
2. Question screen: question number (e.g. 3/10), question, 4 answer buttons, timer
3. Result screen: final score, high score, "Play Again" button

## Rules

- 10 questions, shown one at a time
- 15 seconds per question; when time runs out, the answer counts as wrong
- Only the first click on an answer counts
- Correct answer turns green, wrong turns red (and the correct one is shown)
- Next question appears 1 second after answering
- High score is saved in localStorage

## Acceptance criteria

- [ ] Clicking Start shows question 1 and the timer starts at 15
- [ ] Clicking two answers quickly only counts once
- [ ] Score on the result screen matches the correct answers
- [ ] High score is still there after refreshing the page
- [ ] Layout works on a 375px-wide phone screen

## Out of scope

- No login, no backend, no external libraries
