# 🧠 Quiz Game

A lightweight JavaScript quiz game where the computer randomly selects questions and answers, then checks whether it got them right. Great for learning core JS concepts around randomness, arrays, and logic.

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [How It Works](#how-it-works)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Example Output](#example-output)
- [Future Improvements](#future-improvements)

---

## 📖 Overview

This project simulates a quiz game where:
- A **random question** is picked from a pool of trivia questions
- The **computer randomly selects** one of the available choices
- The result is evaluated to see if the computer answered correctly

Topics covered include JavaScript, Web development, Logic, and Programming fundamentals.

---

## ✨ Features

- 🎲 Random question selection from a multi-category question bank
- 🤖 Computer-driven answer selection
- ✅ Automatic result evaluation with feedback
- 📦 Zero dependencies — pure vanilla JavaScript

---

## ⚙️ How It Works

The game relies on three core functions:

### `getRandomQuestion(questions)`
Picks a random question object from the `questions` array using `Math.random()`.

### `getRandomComputerChoice(choices)`
Picks a random choice from the selected question's `choices` array — simulating the computer "guessing."

### `getResults(question, computerChoice)`
Compares the computer's chosen answer against the correct `answer` field and returns a result string.

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v14 or higher), or any modern browser console

### Run Locally

1. **Clone the repository**
   ```bash
   git clone https://github.com/lorddrago12/Quiz-Game.git
   cd quiz-game
   ```

2. **Run with Node.js**
   ```bash
   node quiz.js
   ```

   Or paste the code directly into your **browser's developer console**.

### Trigger a Round

Add these lines to your script to play a round:

```javascript
const question = getRandomQuestion(questions);
const computerChoice = getRandomComputerChoice(question.choices);
const result = getResults(question, computerChoice);

console.log("Question:", question.question);
console.log("Computer chose:", computerChoice);
console.log("Result:", result);
```

---

## 📁 Project Structure

```
quiz-game/
│
├── quiz.js        # Main game logic (questions array + all functions)
└── README.md      # Project documentation
```

---

## 💡 Example Output

```
Question: What does 'const' declare?
Computer chose: Constant
Result: The computer's choice is correct!
```

```
Question: What does HTML stand for?
Computer chose: HighText Machine Language
Result: The computer's choice is wrong. The correct answer is: HyperText Markup Language
```

---

## 🔮 Future Improvements

- [ ] Add a player input mode so humans can answer questions
- [ ] Track score across multiple rounds
- [ ] Expand the question bank with more categories
- [ ] Add a timer for each question
- [ ] Build a browser-based UI with HTML/CSS

---
