# Theme Switcher — NovaUI

A simple React app with a dark/light mode toggle. The theme is saved to localStorage so it stays after you refresh the page.

## What's inside

- **Toggle button** in the navbar switches between dark and light mode
- **Theme persists** across page reloads via localStorage
- **React Context** shares the current theme across the app
- **Tailwind CSS v4** handles all the styling with `dark:` utility classes

## Tech stack

- React 19
- Vite
- Tailwind CSS v4

## Getting started

```bash
npm install
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

## Project structure

```
src/
├── components/
│   └── Navbar.jsx        # Toggle button lives here
├── context/
│   └── ThemeContext.jsx   # Stores the current theme in state
├── hooks/
│   └── useTheme.js        # Custom hook — reads/writes theme + localStorage
└── App.jsx                # Main page layout
```
