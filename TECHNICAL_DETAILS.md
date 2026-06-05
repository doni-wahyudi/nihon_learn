# Project Technical Details — NihonQuest

NihonQuest is a highly interactive, gamified Japanese language learning single-page web application for beginners focused on N5 mastery, featuring custom cyberpunk retro-arcade styled mini-games, visual novels, virtual economies, item shops, and custom state management.

---

## 1. System Overview & Tech Stack
*   **Framework & Language**: React 19 + Vite 6 + TypeScript 5
*   **Styling**: Pure CSS Modern (Vanilla CSS) with HSL-based Custom Variables (`src/styles/variables.css` and `src/styles/global.css`) for high-contrast accessibility, glow variables, glassmorphic cards, custom touch sliders, and native CSS keyframes.
*   **State & Sound Management**: React Context (`GameContext`) for tracking XP, level tiers, streaks, achievements, sound states, coins economy, inventory stores, active cosmetic equips, and active local storage backup.

---

## 2. Active Routing & Navigation
*   **Authentication Portal Shield**: AuthPage coordinates local user registration and secure logins, isolating game progress states under user-specific prefixes (`nihonquest_state_[username]`).
*   **Main Navigation Layout**: Header Status Bar (showing Level badges, XP progress bar, interactive Streak flame with CSS-pulse, Coins wallet widget, audio setting widgets) and left-aligned Sidebar.
*   **Routes & Panels**:
    *   `Dashboard` (Syllabus Core + Interactive Gamified Arenas switcher)
    *   `Belajar per Bab` (20-chapter structural theory curriculum slide deck)
    *   `Review Kotoba` (3D flip-card vocabulary flashcard stage with difficult filter and vocal speech synthesizer)
    *   `Adventure Mode` (Visual Novel RPG narrative chapters)
    *   `Kana Neon Runner` (Reflex-based Kana matching arcade)
    *   `Particle Connector` (Drag-and-drop N5 particle connector)
    *   `Kanji Boss Fight` (Retro monster combat using Kanji definitions)
    *   `Arcade Shop` (Neo-Akihabara Bazaar purchasing panel)

---

## 3. Core Syllabus Datasets (JLPT N5)
*   **Chapters (1 to 20)**: Comprehensive coverage of Hiragana/Katakana, Greetings, Numbers, Particles (wa, o, ni, de), Demonstratives (Ko-So-A-Do), Verb Tenses & Conjugations (~masu / ~mashita), Static Location (Arimasu / Imasu), i/na Adjectives, Question words (5W+1H), Movement, Gifts (Ageru/Morau/Kureru), Te-form, Desires & Invitations (~tai, ~masen ka), Present Continuous (~te imasu), Permissions & Prohibitions (~te mo ii, ~te wa ikemasen), Dictionary Form, Negatives (~nai), Casual Past (~ta), Reasons (Kara/Node), and Recommendations (~hou ga ii).
*   **Vocabulary categories**: Salam, Makanan, Arah, Benda.

---

## 4. Key Configurations & Restorations
*   `vite.config.ts` and `tsconfig.json` are standard configurations established by Vite React-TS.
*   Google Fonts **Outfit** and **Inter** integrated into the system for displaying premium typographic headers and legible text.
*   All state updates are saved instantly to the browser's `localStorage` (key: `nihonquest_state_[username]`).

---

## 5. Guidelines for Future Chats & Agents
*   **No TailwindCSS**: Strictly use Vanilla CSS via customized design tokens inside `src/styles/variables.css` to build aesthetic elements.
*   **State Updates**: Always use `GameContext` for operations dealing with rewards (XP, streaks, levels, coins, consumables) or status checkups. Do not keep ad-hoc state inside separate isolated game components.
*   **High Contrast**: Keep text colors near-white against slate/dark layouts to ensure outstanding readability under all background gradients.
*   **Mascot Accessories**: Equipping a cosmetic item dynamically renders a floating overlay emoji (e.g. `👑` or `🕶️`) positioned precisely above the avatar's circular frame.

---

## 6. Verification Pipeline & Smoke Tests
*   Run typescript compiler check: `tsc -b`
*   Production build bundling check: `npm run build`
*   Local preview testing: `npm run dev`
