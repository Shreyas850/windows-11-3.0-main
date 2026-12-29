import React, { useMemo, useRef, useState } from "react";
import Draggable from "react-draggable";
import { useParams } from "react-router-dom";
import TitleBar from "../layout/TitleBar";
import { generateInitials } from "../user/UserProfile";
import { useDragBounds } from "../../hooks/useViewport";

const HOME_URL = "https://www.google.com/webhp?igu=1";

function toUrl(input) {
  const value = input.trim();
  if (!value) return HOME_URL;
  if (/^https?:\/\//i.test(value)) return value;
  if (/^[\w-]+(\.[\w-]+)+/.test(value)) return `https://${value}`;
  return `https://www.google.com/search?igu=1&q=${encodeURIComponent(value)}`;
}

function AddressBar({ url, onSubmit, name }) {
  const [value, setValue] = useState(url);

  const host = useMemo(() => {
    try {
      return new URL(url).host.replace(/^www\./, "");
    } catch {
      return "New tab";
    }
  }, [url]);

  return (
    <div className="flex h-11 w-full shrink-0 items-center gap-2 border-b-[1.5px] border-neutral-700 bg-neutral-800 px-2">
      <div className="flex w-24 justify-around py-1">
        <button
          type="button"
          aria-label="Back"
          className="material-symbols-outlined text-xl font-extralight opacity-45"
        >
          arrow_back
        </button>
        <button
          type="button"
          aria-label="Forward"
          className="material-symbols-outlined text-xl font-extralight opacity-45"
        >
          arrow_forward
        </button>
        <button
          type="button"
          aria-label="Reload"
          onClick={() => onSubmit(url)}
          className="material-symbols-outlined rounded-xl text-xl font-extralight hover:bg-neutral-600 hover:bg-opacity-50"
        >
          refresh
        </button>
      </div>

      <form
        className="flex h-8 min-w-0 flex-1 items-center gap-2 rounded-xl bg-neutral-700 px-3"
        onSubmit={(event) => {
          event.preventDefault();
          const next = toUrl(value);
          setValue(next);
          onSubmit(next);
        }}
      >
        <span className="material-symbols-outlined text-[18px] opacity-60" aria-hidden="true">
          search
        </span>
        <input
          aria-label="Address and search bar"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          onFocus={(event) => event.target.select()}
          placeholder="Search Google or type a URL"
          className="min-w-0 flex-1 bg-transparent text-sm text-white placeholder-neutral-400 focus:outline-none"
          spellCheck="false"
        />
        <span className="hidden max-w-[10rem] truncate text-xs text-neutral-400 md:block" aria-hidden="true">
          {host}
        </span>
      </form>

      <div
        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-500 text-[10px] font-semibold text-white"
        title={name ? `Signed in as ${name}` : "Guest"}
      >
        {name ? generateInitials(name) : "G"}
      </div>
      <img
        src="/images/options/dots.png"
        alt=""
        className="m-1 h-4 w-4 shrink-0 rotate-90 opacity-60"
      />
    </div>
  );
}

export default function Browser({ isAppOpen, toggleBrowser }) {
  const nodeRef = useRef(null);
  const bounds = useDragBounds(1128, 720);
  const { name } = useParams();
  const [url, setUrl] = useState(HOME_URL);
  const [reloadKey, setReloadKey] = useState(0);

  const navigate = (nextUrl) => {
    setUrl(nextUrl);
    setReloadKey((key) => key + 1);
  };

  if (!isAppOpen) {
    return <div className="hidden" aria-hidden="true" />;
  }

  return (
    <div className="pointer-events-none absolute z-30 h-screen w-full">
      <Draggable handle=".title-bar" nodeRef={nodeRef} bounds={bounds}>
        <div
          ref={nodeRef}
          role="dialog"
          aria-label="Browser"
          className="window pointer-events-auto flex h-[min(45rem,calc(100vh-5.5rem))] w-[min(70.5rem,calc(100vw-1rem))] flex-col overflow-hidden rounded-xl border-[1.5px] border-neutral-700 bg-black text-white"
        >
          <TitleBar title="Google Chrome" onClose={toggleBrowser} onMinimize={toggleBrowser} />
          <AddressBar url={url} onSubmit={navigate} name={name} />
          <div className="min-h-0 flex-1 bg-white">
            <iframe
              key={reloadKey}
              src={url}
              title="Browser content"
              className="h-full w-full border-0"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="shrink-0 border-t border-neutral-800 bg-neutral-900 px-3 py-1 text-[11px] text-neutral-500">
            Some sites refuse to load inside a frame. Try google.com, wikipedia.org or your own project URLs.
          </div>
        </div>
      </Draggable>
    </div>
  );
}
