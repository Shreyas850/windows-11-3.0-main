import React, { useEffect, useRef, useState } from "react";
import Draggable from "react-draggable";
import TitleBar from "../layout/TitleBar";
import { useDragBounds } from "../../hooks/useViewport";

const WINDOW_CLASS =
  "window pointer-events-auto flex flex-col w-[min(70.5rem,calc(100vw-1rem))] h-[min(45rem,calc(100vh-5.5rem))] rounded-xl overflow-hidden border-[1.5px] border-neutral-700 bg-black";

const COMMANDS = {
  help: [
    "Available commands:",
    "  help            show this help",
    "  whoami          print the owner of this machine",
    "  ls              list available apps",
    "  open <app>      launch an app (chrome, edge, explorer, calculator, vscode, terminal, spotify, emoji)",
    "  about           a short bio",
    "  date            current date and time",
    "  echo <text>     print text back",
    "  clear           clear the screen",
  ],
  whoami: ["shreyas", "role: full-stack developer"],
  about: [
    "Shreyas M S - full-stack developer.",
    "React, Next.js, Node.js, Python, Django and a lot of curiosity.",
    "Open File Explorer to read the longer version.",
  ],
  ls: [
    "chrome.exe      edge.exe        explorer.exe",
    "calculator.exe  vscode.exe      terminal.exe",
    "spotify.exe     emoji-tictactoe.exe",
  ],
};

const APP_ALIASES = {
  chrome: { action: "browser" },
  browser: { action: "browser" },
  edge: { action: "browser" },
  explorer: { action: "explorer" },
  files: { action: "explorer" },
  about: { action: "explorer" },
  calculator: { action: "calculator" },
  calc: { action: "calculator" },
  vscode: { action: "vscode" },
  code: { action: "vscode" },
  terminal: { action: "app", subAction: "terminal" },
  spotify: { action: "app", subAction: "spotify" },
  emoji: { action: "app", subAction: "emoji" },
  recycle: { action: "recycle" },
};

const WELCOME = [
  "Windows PowerShell",
  "Copyright (C) Microsoft Corporation. All rights reserved.",
  "",
  "Type `help` to see what this little shell can do.",
];

function Terminal({ onLaunch }) {
  const [history, setHistory] = useState(WELCOME);
  const [command, setCommand] = useState("");
  const inputRef = useRef(null);
  const bottomRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: "end" });
  }, [history]);

  const run = (rawCommand) => {
    const trimmed = rawCommand.trim();
    const [name, ...args] = trimmed.split(/\s+/);
    const lower = name?.toLowerCase();
    const lines = [`PS C:\\Users\\shreyas> ${trimmed}`];

    if (!trimmed) {
      setHistory((current) => [...current, "PS C:\\Users\\shreyas>"]);
      return;
    }

    if (lower === "clear") {
      setHistory([]);
      return;
    }

    if (lower === "echo") {
      lines.push(args.join(" "));
    } else if (lower === "date") {
      lines.push(new Date().toString());
    } else if (lower === "open") {
      const target = args[0]?.toLowerCase();
      const app = APP_ALIASES[target];
      if (!app) {
        lines.push(`open: cannot find "${args[0] ?? ""}". Try \`ls\`.`);
      } else {
        lines.push(`Starting ${target}...`);
        onLaunch?.(app);
      }
    } else if (COMMANDS[lower]) {
      lines.push(...COMMANDS[lower]);
    } else {
      lines.push(
        `'${name}' is not recognized as a command. Type \`help\` for the list.`
      );
    }

    setHistory((current) => [...current, ...lines]);
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      run(command);
      setCommand("");
    }
    if (event.key === "ArrowUp") {
      const lastCommand = [...history]
        .reverse()
        .find((line) => line.startsWith("PS C:\\Users\\shreyas> "));
      if (lastCommand) {
        setCommand(lastCommand.replace("PS C:\\Users\\shreyas> ", ""));
      }
    }
  };

  return (
    <div className="flex h-full flex-col overflow-hidden bg-black p-4 font-mono text-sm text-white">
      <div className="flex-1 overflow-y-auto" aria-live="polite">
        {history.map((line, index) => (
          <div key={index} className={line === "" ? "h-4" : "whitespace-pre-wrap break-words"}>
            {line}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      <form
        className="mt-2 flex items-center gap-2"
        onSubmit={(event) => {
          event.preventDefault();
          run(command);
          setCommand("");
        }}
      >
        <label htmlFor="terminal-input" className="shrink-0 text-emerald-400">
          PS C:\Users\shreyas&gt;
        </label>
        <input
          id="terminal-input"
          ref={inputRef}
          className="flex-1 bg-transparent focus:outline-none"
          value={command}
          onChange={(event) => setCommand(event.target.value)}
          onKeyDown={handleKeyDown}
          autoComplete="off"
          spellCheck="false"
          aria-label="Terminal command"
        />
      </form>
    </div>
  );
}

function Frame({ src, title }) {
  return (
    <iframe
      title={title}
      src={src}
      className="h-full w-full bg-neutral-900"
      loading="lazy"
      referrerPolicy="no-referrer"
      allowFullScreen
    />
  );
}

function Apps({ isAppOpen, toggleApp, input, onLaunch }) {
  const nodeRef = useRef(null);
  const bounds = useDragBounds(1128, 720);

  if (!isAppOpen) {
    return <div className="hidden" aria-hidden="true" />;
  }

  const titles = {
    emoji: "Emoji TicTacToe",
    spotify: "Spotify",
    terminal: "Windows PowerShell",
  };

  return (
    <div className="pointer-events-none absolute z-30 h-screen w-full">
      <Draggable handle=".title-bar" nodeRef={nodeRef} bounds={bounds}>
        <div ref={nodeRef} role="dialog" aria-label={titles[input] ?? "App"} className={WINDOW_CLASS}>
          <TitleBar title={titles[input] ?? "App"} onClose={toggleApp} onMinimize={toggleApp} />

          <div className="min-h-0 flex-1">
            {input === "emoji" && (
              <Frame src="https://emoji-tic-tac-toe.vercel.app/" title="Emoji TicTacToe" />
            )}
            {input === "spotify" && (
              <Frame
                src="https://open.spotify.com/embed/playlist/3rxbSirTaXLDgKUOKzLpYL?utm_source=generator&theme=0"
                title="Spotify player"
              />
            )}
            {input === "terminal" && (
              <div className="h-full bg-black">
                <div className="flex h-full flex-col">
                  <div className="flex shrink-0 items-center gap-2 border-b border-neutral-800 px-4 py-1 text-xs text-neutral-400">
                    Windows PowerShell
                  </div>
                  <div className="min-h-0 flex-1">
                    <Terminal onLaunch={onLaunch} />
                  </div>
                </div>
              </div>
            )}
            {!["emoji", "spotify", "terminal"].includes(input) && (
              <div className="flex h-full flex-col items-center justify-center gap-2 text-center text-sm text-neutral-300">
                <span className="material-symbols-outlined text-4xl">apps</span>
                Pick an app from the desktop or the Start menu.
              </div>
            )}
          </div>
        </div>
      </Draggable>
    </div>
  );
}

export default Apps;
