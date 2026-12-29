import React, { useEffect, useRef, useState } from "react";
import Draggable from "react-draggable";
import TitleBar from "../layout/TitleBar";
import { useDragBounds } from "../../hooks/useViewport";

const REPO_URL = "https://github.com/Shreyas850/windows-11-3.0-main";
const PROJECT_URL = "https://github1s.com/Shreyas850/windows-11-3.0-main";

export default function VsCode({ isAppOpen, toggleVsCode }) {
  const nodeRef = useRef(null);
  const bounds = useDragBounds(1128, 720);
  const [loaded, setLoaded] = useState(false);
  const [slow, setSlow] = useState(false);

  useEffect(() => {
    if (!isAppOpen || loaded) return undefined;
    const timer = window.setTimeout(() => setSlow(true), 8000);
    return () => window.clearTimeout(timer);
  }, [isAppOpen, loaded]);

  if (!isAppOpen) {
    return <div className="hidden" aria-hidden="true" />;
  }

  return (
    <div className="pointer-events-none absolute z-30 h-screen w-full">
      <Draggable handle=".title-bar" nodeRef={nodeRef} bounds={bounds}>
        <div
          ref={nodeRef}
          role="dialog"
          aria-label="Visual Studio Code"
          className="window pointer-events-auto flex h-[min(45rem,calc(100vh-5.5rem))] w-[min(70.5rem,calc(100vw-1rem))] flex-col overflow-hidden rounded-xl border-[1.5px] border-neutral-700 bg-[#1e1e1e]"
        >
          <TitleBar
            title="Visual Studio Code"
            onClose={toggleVsCode}
            onMinimize={toggleVsCode}
            icon="/images/apps/vscode.svg"
          />

          <div className="flex h-9 shrink-0 items-center justify-between border-b border-black/40 bg-[#252526] text-xs text-neutral-300">
            <div className="flex h-full items-center gap-2 border-r border-black/40 bg-[#1e1e1e] px-4">
              <img src="/images/apps/vscode.svg" alt="" className="h-3.5 w-3.5" />
              AboutMe.jsx
            </div>
            <div className="flex items-center gap-3 px-3">
              <a
                href={REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white hover:underline"
              >
                View on GitHub ↗
              </a>
            </div>
          </div>

          <div className="relative min-h-0 flex-1 bg-[#1e1e1e]">
            {!loaded && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-sm text-neutral-400">
                <span className="material-symbols-outlined animate-pulse text-3xl">code</span>
                Loading the editor…
                {slow && (
                  <a
                    href={PROJECT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 underline"
                  >
                    Taking too long? Open it in a new tab.
                  </a>
                )}
              </div>
            )}
            <iframe
              src={PROJECT_URL}
              title="Visual Studio Code (GitHub1s)"
              onLoad={() => setLoaded(true)}
              className="h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="flex h-6 shrink-0 items-center justify-between bg-[#007acc] px-3 text-[11px] text-white">
            <span>main*</span>
            <span>UTF-8 · JavaScript React</span>
          </div>
        </div>
      </Draggable>
    </div>
  );
}
