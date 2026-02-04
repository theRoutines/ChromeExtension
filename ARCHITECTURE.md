# Why React Needs a Build Step in Chrome Extensions

If you look at the source code of this project, you'll see files like `App.jsx`, `index.css` with `@tailwind` rules, and `import` statements. However, if you look at the `dist` folder after running `npm run build`, you'll see a single `index.html`, some `.css` files, and `.js` files. 

This document explains why that transition is necessary.

## 1. Browsers Don't Speak JSX
React uses **JSX** (JavaScript XML), which allows us to write HTML-like structures directly in JavaScript. While JSX makes development much faster and more readable, it is **not valid JavaScript**. 
- Browsers (and Chrome Extensions) can only execute standard ECMAScript (Vanilla JS).
- The **Build process** use a compiler (like Vite/Babel) to convert JSX like `<div>Hello</div>` into plain JS like `React.createElement('div', null, 'Hello')`.

## 2. The Module Problem
We use `import` and `export` to keep our code modular and organized. While modern browsers support ES Modules, they often handle them differently in extension environments, especially regarding file paths and performance.
- The build process **bundles** multiple files into a few optimized chunks. 
- It ensures that all dependencies are correctly linked so Chrome can load them instantly from the local extension directory.

## 3. Tailwind CSS & PostCSS
Tailwind uses special directives like `@tailwind base` and `@apply`. These are part of a CSS pre-processor.
- A browser cannot interpret these directly. It just sees them as invalid CSS.
- The build step runs **PostCSS**, which scans your HTML/JSX files, finds the classes you've used (like `bg-slate-800`), and generates a **vanilla CSS file** containing only the styles you actually need.

## 4. Manifest V3 Requirements
Chrome's **Manifest V3** has strict security policies (CSP). It forbids "remote code execution" and often restricts the use of internal "eval" functions that some development environments use to reload code on the fly.
- By building a static `dist` folder, we provide Chrome with a **pre-compiled, deterministic set of files**.
- This makes the extension safer, faster, and compliant with Chrome Web Store standards.

## Summary of the Workflow

```mermaid
graph LR
    A[React Source / JSX] --> B(Build Step: Vite/PostCSS)
    B --> C[Vanilla JS / CSS / HTML]
    C --> D{Chrome Extension}
    D --> E[Production Ready Popup]
```

By running `npm run build`, we bridge the gap between **Modern Developer Experience** (React, Tailwind, Modules) and **Extension Platform Requirements** (Vanilla JS, Static Assets, CSP Compliance).
