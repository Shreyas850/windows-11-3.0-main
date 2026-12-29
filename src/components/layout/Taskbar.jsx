import React, { useEffect, useState } from "react";

const TaskbarButton = ({ label, icon, onClick, isActive }) => (
  <button
    type="button"
    aria-label={label}
    aria-pressed={isActive}
    title={label}
    onClick={onClick}
    className={`relative flex h-full w-11 items-center justify-center rounded-md transition-colors duration-150 ${
      isActive ? "bg-neutral-700/70" : "hover:bg-neutral-700"
    } focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-400`}
  >
    <img src={icon} alt="" className="h-7 w-7 object-contain" draggable="false" />
    {isActive && (
      <span
        aria-hidden="true"
        className="absolute bottom-0.5 h-[3px] w-4 rounded-full bg-sky-400"
      />
    )}
  </button>
);

export default function Taskbar({
  toggleStart,
  toggleExplorer,
  toggleBrowser,
  openWindows = {},
}) {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const intervalID = setInterval(() => setCurrentTime(new Date()), 15000);
    return () => clearInterval(intervalID);
  }, []);

  const formatDate = (date) =>
    date
      .toLocaleDateString([], { month: "2-digit", day: "2-digit", year: "numeric" })
      .replace(/^0/, "");

  const formatTime = (time) =>
    time.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  return (
    <div className="fixed bottom-0 z-40 flex h-[3.2rem] w-full select-none items-center justify-between border-t-[0.2px] border-neutral-700 bg-neutral-800/95 py-[0.2rem] text-white backdrop-blur-md">
      <div className="w-[15%]" />

      <div className="flex h-full items-center gap-0.5">
        <TaskbarButton
          label="Start"
          icon="/images/apps/windows.png"
          onClick={toggleStart}
          isActive={openWindows.start}
        />
        <TaskbarButton
          label="File Explorer"
          icon="/images/apps/explorer.png"
          onClick={toggleExplorer}
          isActive={openWindows.explorer}
        />
        <TaskbarButton
          label="Microsoft Edge"
          icon="/images/apps/edge.png"
          onClick={toggleBrowser}
          isActive={openWindows.browser}
        />
      </div>

      <div className="flex h-full items-center">
        <button
          type="button"
          aria-label="Show hidden icons"
          className="material-symbols-outlined flex h-9 w-8 rotate-180 items-center justify-center rounded-lg font-light hover:bg-neutral-700"
        >
          expand_more
        </button>
        <div
          className="my-1 flex h-[calc(100%-0.5rem)] items-center gap-x-1.5 rounded-lg px-2 hover:bg-neutral-700"
          title="Network, sound and battery"
        >
          <span className="material-symbols-outlined text-sm" aria-hidden="true">
            wifi
          </span>
          <span className="material-symbols-outlined text-lg" aria-hidden="true">
            volume_up
          </span>
          <span className="material-symbols-outlined rotate-180 text-lg" aria-hidden="true">
            battery_low
          </span>
        </div>
        <time
          className="my-1 flex h-[calc(100%-0.5rem)] items-center rounded-lg px-2 hover:bg-neutral-700"
          dateTime={currentTime.toISOString()}
        >
          <div className="ml-1 flex flex-col items-end text-[0.8em] leading-tight">
            <div>{formatTime(currentTime)}</div>
            <div>{formatDate(currentTime)}</div>
          </div>
          <span className="material-symbols-outlined ml-1 text-xl" aria-hidden="true">
            notifications
          </span>
        </time>
        <div className="group flex h-full w-3 items-center justify-center">
          <span className="invisible text-md text-neutral-400 group-hover:visible" aria-hidden="true">
            |
          </span>
        </div>
      </div>
    </div>
  );
}
