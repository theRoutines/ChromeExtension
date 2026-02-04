# Notes Extension 🌑🟡

A premium, high-contrast Chrome Extension for quick note-taking, built with **React**, **Vite**, and **Tailwind CSS**.

## Features

- **Noir Yellow Theme**: High-contrast Slate-800 background with vibrant yellow accents.
- **Real-time Persistence**: Uses `localStorage` to keep your notes safe across sessions.
- **Smart Sorting**: Pinned notes always stay at the top.
- **Instant Search**: Filter through your notes with a modern search interface.
- **Inline Editing**: Click any note to edit it directly—no messy prompts.
- **Modern Tech Stack**: React (Functional Components + Hooks), Manifest V3, and Tailwind CSS.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v16 or higher)
- [npm](https://www.npmjs.com/)

### Installation

1. Clone or download this repository.
2. Open your terminal in the project directory.
3. Install dependencies:
   ```bash
   npm install
   ```

### Development

To run the app in development mode (standard web view):
```bash
npm run dev
```

### Building for Chrome

Since Chrome extensions require optimized vanilla JavaScript, you must build the project before loading it:

1. Run the build command:
   ```bash
   npm run build
   ```
2. This creates a `dist` folder containing the compiled extension.

### Loading into Chrome

1. Open Chrome and go to `chrome://extensions`.
2. Enable **"Developer mode"** (top-right toggle).
3. Click **"Load unpacked"**.
4. Select the `dist` folder from this project's directory.
5. Pin the extension and start taking notes!

## File Structure

- `src/App.jsx`: Main application container.
- `src/components/`: Reusable UI components (NoteItem, NoteEditor, SearchBar).
- `src/hooks/`: Custom state logic (`useNotes`).
- `src/utils/`: Utility modules (localStorage abstraction).
- `public/manifest.json`: Extension configuration for Chrome.
- `index.html`: The entry point for the popup.

## Why Build?

For a detailed technical explanation of why React needs a build step for Chrome Extensions, see [ARCHITECTURE.md](./ARCHITECTURE.md).

React / JSX / Tailwind Source Code
            ↓
      Build Step (Vite + PostCSS)
            ↓
   Static HTML / CSS / JavaScript
            ↓
      Chrome Extension Popup
