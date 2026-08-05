# Tic-Tac-Toe — Human vs Machine

A clean, no-login, free-to-play Tic-Tac-Toe game with a smart CPU opponent. Play instantly in the browser — no sign-up, no backend, no dependencies.

**🎮 Live Demo:** [tic-tac-toe-topaz-ten-35.vercel.app](https://tic-tac-toe-topaz-ten-35.vercel.app)

---

## Features

- **Two difficulty levels**
  - **Standard** — CPU plays smart (wins/blocks when it can) but is beatable with good strategy.
  - **God Mode** — CPU prioritizes center and corners after checking for wins/blocks, making it nearly unbeatable.
- **Persistent scoreboard** — wins, losses, and draws are saved in the browser (`localStorage`) and survive page refreshes.
- **Randomized first move** — either you or the CPU may go first each round, keeping games unpredictable.
- **Win highlighting** — the winning line is visually highlighted when a game ends.
- **Responsive design** — works on both desktop and mobile screens.
- **Zero dependencies** — pure HTML, CSS, and vanilla JavaScript. No frameworks, no build step.

---

## File Structure

```
tictactoe/
├── index.html          ← Main HTML (entry point)
├── css/
│   └── style.css        ← All styling
├── js/
│   └── game.js           ← Game logic, CPU AI, score persistence
└── README.md
```

---

## How to Play

1. On the home screen, choose a difficulty: **Standard** or **God Mode**.
2. Click **Start Game**.
3. Tap any empty cell to place your mark (**X**). The CPU (**O**) responds automatically.
4. First to get three in a row (horizontally, vertically, or diagonally) wins. If the board fills up with no winner, it's a draw.
5. Your Wins / Draws / Losses are tracked automatically and shown on both the home screen and the in-game header.
6. Click **New Round** to play again, or **Main Menu** to go back and switch difficulty.

---

## CPU Logic

The computer's move selection follows this priority order:

1. **Win immediately** — if it has a winning move available, take it.
2. **Block the player** — if the player is one move from winning, block it.
3. **Positional strategy** *(God Mode only)* — prefer the center, then corners.
4. **First available cell** — fallback if none of the above apply.

---

## Tech Stack

| Layer      | Technology                     |
|------------|---------------------------------|
| Structure  | HTML5                           |
| Styling    | CSS3 (custom properties, Grid, Flexbox, animations) |
| Logic      | Vanilla JavaScript (ES6)        |
| Fonts      | Google Fonts — Syne, Space Mono |
| Persistence| Browser `localStorage`          |
| Hosting    | [Vercel](https://vercel.com)    |

---

## Running Locally

No build tools or installation required — it's a static site.

```bash
git clone https://github.com/dipanshu-kashyap00/tic-tac-toe.git
cd tic-tac-toe
```

Then either:
- Double-click `index.html` to open it directly in your browser, **or**
- Serve it locally (recommended, so `localStorage` behaves exactly like production):
  ```bash
  python3 -m http.server 8000
  ```
  Then visit `http://localhost:8000`.

---

## Deployment

This project is deployed on **Vercel** as a static site — no build configuration needed.

To deploy your own copy:
1. Fork or clone this repo.
2. Go to [vercel.com](https://vercel.com) → **Add New → Project**.
3. Import the repository.
4. Leave the framework preset as **Other** and click **Deploy**.

---

## License

Free to use, modify, and share.