# MineSweeper (React + TypeScript + Vite)

A classic Minesweeper game built with **React 19**, **TypeScript**, and **Vite**. This project is a small playable demo featuring:

- ✅ Classic Minesweeper gameplay (reveal cells, place flags)
- ✅ First-click safe: mines are placed after the first move
- ✅ Recursive reveal (empty cells open neighbors)
- ✅ Win / lose game state and overlay
- ✅ Difficulty presets (Easy / Medium / Hard)
- ✅ Responsive grid layout using CSS variables

---

## 🚀 Getting Started

### Install dependencies

```bash
npm install
```

### Run development server

```bash
npm run dev
```

Open the URL shown in the terminal (usually http://localhost:5173).

### Build for production

```bash
npm run build
```

### Preview production build locally

```bash
npm run preview
```

### Lint (ESLint)

```bash
npm run lint
```

---

## 🧠 How the game works

The core game logic lives in `src/gameLogic.ts`. The app tracks state using a 2D `Cell[][]` board where each cell stores:

- `isMine`
- `isRevealed`
- `isFlagged`
- `adjacentMines`

Mines are placed only after the first click to guarantee the first revealed cell is never a mine.

---

## 🧩 Project Structure

- `src/App.tsx` – Main game component and state orchestration
- `src/components/Board.tsx` – Grid layout and cell rendering
- `src/components/Cell.tsx` – Individual cell UI + click handlers
- `src/components/GameHeader.tsx` – Mine counter, timer, restart button
- `src/components/GameOverlay.tsx` – Win/Lose overlay
- `src/types.ts` – Type definitions and difficulty settings

---

## 🧪 Development Notes

- The game uses shallow state updates (e.g., `setBoard([...board])`) after mutating nested cell objects.
- CSS uses custom properties like `--cols` and `--rows` to make the grid responsive.

---

## 💡 Ideas / Next Enhancements

- Add sound effects and animations
- Add custom board size/mine count input
- Add leaderboards and best-time tracking
- Add touch-friendly controls for mobile

---

## 📄 License

This project is provided as-is (no license specified). Feel free to use it for learning or as a starting point.
