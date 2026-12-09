# Snooker Score Counter — Rank & Theme Edition

## Run Locally on Your Laptop

1. Open a terminal inside the `snooker-score-counter` folder.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open the local URL shown in the terminal (usually `http://localhost:5173`).

## File Roadmap

- `package.json` — Project scripts (`dev`, `build`, `preview`) and React/Vite dependencies.
- `index.html` — Root HTML document mount point (`#root`) and page title.
- `vite.config.js` — Vite bundler configuration with `@vitejs/plugin-react`.
- `src/main.jsx` — React entry point that loads `src/styles/rankAnimations.css` and mounts `App`.
- `src/App.jsx` — Top-level application state, frame counter, player score/break/history logic, top bar, bottom navigation, and modals.
- `src/data/snookerConfig.js` — Snooker ball values (`+1` to `+7`), default special words, player color palette, and all 7 rank tiers (`Bronze` through `Grand Master`).
- `src/hooks/useRankSystem.js` — Persistent `localStorage` hook managing daily rank clicks, 24-hour cycle reset timer, rank progression, and theme selection.
- `src/utils/playerHelpers.js` — Hex color shading/contrast helpers, player palette resolver, special-word matcher, and countdown formatter.
- `src/styles/rankAnimations.css` — Keyframes and animation classes for flying rank background items, special player-box particles, sheen sweeps, and border pulses.
- `src/components/Icons.jsx` — Self-contained inline SVG icons (no external icon package required).
- `src/components/RankArtwork.jsx` — Vector artwork for bricks, steel plates, gold bullion, crystals, diamonds, crowns, and imperial stars.
- `src/components/RankFlyingBackground.jsx` — Full-screen background layer rendering flying rank items for the active rank.
- `src/components/PlayerBoxFlyingAnimation.jsx` — Inner player-card animation layer rendering rank-matched flying items when a special word is used.
- `src/components/PlayerCounterCard.jsx` — Individual player counter card with header controls, split `-1` / `+1` tap zones, tap-to-open keypad score, and rank-themed special-word styling.
- `src/components/ScoreKeypadModal.jsx` — Pop-up keypad modal with quick snooker ball buttons (`+1` to `+7`), `0–9` number pad, and `+ Add` / `− Minus` actions.
- `src/components/PlayerFormModal.jsx` — Modal for adding a new player (with automatic random color) or editing an existing player's name, color, or special word.
- `src/components/RankView.jsx` — Rank progression screen with daily upgrade click button, 24h cycle timer, and full-app rank theme selector.
- `src/components/TimerView.jsx` — Snooker shot clock timer (`15s`, `30s`, `45s`, start/pause/reset).
- `src/components/SettingsView.jsx` — Custom special-word manager and 24h cycle / score / rank reset controls.
