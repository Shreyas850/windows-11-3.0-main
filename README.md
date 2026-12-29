# <div style="margin:10px 0px; font-size:50px;" align="center">🖥️ Windows 11</div>

<p align="center">
  <strong>An interactive Windows 11 desktop, built as a portfolio.</strong><br />
  Draggable windows, a working calculator, a terminal that answers back, a start menu with search — all in the browser.
</p>

<p align="center">
  <img src="public/screenshots/desktop.png" alt="Desktop" width="49%">
  <img src="public/screenshots/lockscreen.png" alt="Lock screen" width="49%">
</p>

<p align="center">
  <strong>Any password unlocks the demo — no real credentials are checked or stored.</strong>
</p>

## ✨ What's inside

| App | What it does |
| --- | --- |
| 🌐 **Chrome / Edge** | A browser shell with a real address bar. Type a search term or a URL and it loads inside the window. |
| 🧮 **Calculator** | A real calculator: precedence, brackets, decimals, percentages, powers, keyboard input — no `eval()`. |
| 📁 **File Explorer** | About me, education, skills, projects and résumé, laid out like Windows Explorer. |
| 💻 **VS Code** | The project source, opened in an embedded GitHub1s editor. |
| 🕹️ **Emoji Tic-Tac-Toe** | The classic game, embedded. |
| 🎵 **Spotify** | A playlist player, embedded. |
| ⌨️ **Terminal** | A small PowerShell-style shell. Try `help`, `ls`, `whoami`, `open chrome`, `date`, `clear`. |
| 🗑️ **Recycle Bin** | Restore or empty the (joke) deleted files. |
| 💤 **Power menu** | Sleep, shut down, or close the window — one of those is a trap. |

Plus: a start menu with app search, desktop icons you can drag around, a context menu on right-click, a live clock, and a torch easter egg.

## 🚀 Getting started

```bash
git clone https://github.com/Shreyas850/windows-11-3.0-main
cd windows-11-3.0-main
npm install
npm start
```

The app opens at [http://localhost:3000](http://localhost:3000).

Other scripts:

```bash
npm test            # watch mode (Jest + React Testing Library)
npm test -- --watchAll=false   # single run, used in CI
npm run build       # production build in ./build
```

## 🗂️ Project structure

```
public/                  static assets (icons, wallpapers, audio, screenshots)
src/
  Pages/                 route-level screens: lock screen, desktop
  components/
    apps/                Calculator, Browser, Explorer, VsCode, Terminal, Torch ...
    layout/              Taskbar, StartMenu, shared TitleBar
    user/                Login, UserProfile
    utilities/           Power menu, right-click menu, lock screen slider
  data/                  profile content, app metadata, skill icons
  hooks/useViewport.js   viewport tracking + drag bounds for windows
  utils/calculator.js    small, tested expression parser
```

## 🧠 Implementation notes

- **No third-party hotlinks.** App icons are local SVG/PNG files, and the wallpaper is pure CSS, so the desktop renders correctly offline and cannot break because someone else's CDN went down.
- **Safe maths.** The calculator uses a hand-written recursive-descent parser (`src/utils/calculator.js`) covered by unit tests, instead of `eval()`.
- **Windows stay on screen.** Every window uses `useDragBounds`, so drag constraints follow resizes and never let a window disappear behind the taskbar.
- **Fast first paint.** The skills page is code-split behind `React.lazy` and uses tree-shakeable brand icons, which took the production bundle from ~2.5 MB to ~130 kB of JavaScript (gzipped, everything included).
- **Keyboard & screen readers.** Desktop icons are real buttons (Tab + Enter), the start menu search supports Enter/Escape, dialogs are labelled, and errors are announced with `aria-live`.

## 🛠️ Tech

React 18 · React Router · Tailwind CSS + daisyUI · Framer Motion · react-draggable · Jest + React Testing Library · Vercel Analytics

## 🧪 Tests

```bash
npm test -- --watchAll=false
```

- `src/utils/calculator.test.js` — expression parsing, precedence, error handling.
- `src/components/apps/Calculator.test.js` — button-driven calculations and errors.

## 📸 Screenshots

<p align="center">
  <img src="public/screenshots/browser.png" alt="Browser" width="400">
  <img src="public/screenshots/vscode.png" alt="VS Code" width="400">
  <img src="public/screenshots/calculator.png" alt="Calculator" width="400">
  <img src="public/screenshots/emoji.png" alt="Emoji Tic-Tac-Toe" width="400">
  <img src="public/screenshots/explorer.png" alt="Explorer" width="400">
  <img src="public/screenshots/startmenu.png" alt="Start menu" width="400">
</p>

> Some screenshots predate the latest UI polish; the live app is the source of truth.

## 🤝 Contributing

Issues and pull requests are welcome. Fork the repo, make a focused change, run `npm test` and `npm run build`, then open a PR describing what changed and why.

## 💡 Inspiration

Originally inspired by [Vivek Patel's portfolio](https://vivek9patel.github.io/) and [w11CSS](https://github.com/laaouatni/w11CSS).

## 📬 Contact

- GitHub: [@Shreyas850](https://github.com/Shreyas850)
- Email: [shreyasms49@gmail.com](mailto:shreyasms49@gmail.com)
