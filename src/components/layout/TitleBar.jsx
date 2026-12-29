import React from "react";

/**
 * Shared Windows 11 title bar.
 *
 * Every app window used to duplicate its own copy of these controls, which made
 * behaviour (and accessibility) inconsistent. Keeping them in one place means
 * all windows close, minimise and label themselves the same way.
 */
export default function TitleBar({ title, onClose, onMinimize, icon }) {
  const stopDrag = (event) => event.stopPropagation();

  return (
    <div className="title-bar flex h-9 w-full shrink-0 items-center justify-between bg-neutral-900/80 text-white select-none">
      <div className="flex min-w-0 items-center gap-2 pl-4 text-sm font-normal">
        {icon ? <img src={icon} alt="" className="h-4 w-4" /> : null}
        <span className="truncate">{title}</span>
      </div>
      <div className="flex h-full items-center">
        <button
          type="button"
          aria-label={`Minimise ${title || "window"}`}
          title="Minimise"
          onMouseDown={stopDrag}
          onClick={onMinimize}
          className="material-symbols-outlined flex h-full w-11 items-center justify-center text-xl hover:bg-neutral-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-400"
        >
          minimize
        </button>
        <span
          aria-hidden="true"
          className="material-symbols-outlined flex h-full w-11 items-center justify-center text-sm opacity-50"
        >
          check_box_outline_blank
        </span>
        <button
          type="button"
          aria-label={`Close ${title || "window"}`}
          title="Close"
          onMouseDown={stopDrag}
          onClick={onClose}
          className="material-symbols-outlined flex h-full w-12 items-center justify-center text-xl hover:bg-red-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-400"
        >
          close
        </button>
      </div>
    </div>
  );
}
