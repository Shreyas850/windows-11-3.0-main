import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

function Power({ toggleStart, setInput, setIsSleeping, setActionType }) {
  const navigate = useNavigate();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!isDropdownOpen) return undefined;

    const handlePointerDown = (event) => {
      if (!containerRef.current?.contains(event.target)) setIsDropdownOpen(false);
    };
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setIsDropdownOpen(false);
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isDropdownOpen]);

  function handleCloseWindow() {
    toggleStart();
    setIsDropdownOpen(false);
    setInput("close");
  }

  function handleShutDown() {
    setIsSleeping(true);
    setActionType("shutdown");
    toggleStart();
    window.setTimeout(() => navigate("/"), 2700);
  }

  function handleSleep() {
    setIsSleeping(true);
    toggleStart();
    setActionType("sleep");
    setIsDropdownOpen(false);
  }

  return (
    <div className="relative" ref={containerRef}>
      <button
        type="button"
        aria-label="Power options"
        aria-expanded={isDropdownOpen}
        aria-haspopup="menu"
        onClick={() => setIsDropdownOpen((open) => !open)}
        className="flex h-9 w-9 items-center justify-center rounded-md hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-400"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 21c4.411 0 8-3.589 8-8 0-3.35-2.072-6.221-5-7.411v2.223A6 6 0 0 1 18 13c0 3.309-2.691 6-6 6s-6-2.691-6-6a5.999 5.999 0 0 1 3-5.188V5.589C6.072 6.779 4 9.65 4 13c0 4.411 3.589 8 8 8z"></path>
          <path d="M11 2h2v10h-2z"></path>
        </svg>
      </button>

      {isDropdownOpen && (
        <ul
          role="menu"
          className="absolute bottom-full right-0 z-50 mb-2 w-52 overflow-hidden rounded-lg border border-white/10 bg-neutral-800 p-1.5 text-sm text-white shadow-2xl"
        >
          {[
            { label: "Sleep", onClick: handleSleep },
            { label: "Shut down", onClick: handleShutDown },
            { label: "Close the window?", onClick: handleCloseWindow },
          ].map((item) => (
            <li key={item.label} role="none">
              <button
                type="button"
                role="menuitem"
                onClick={item.onClick}
                className="w-full rounded-md px-3 py-2 text-left hover:bg-white/10 focus-visible:bg-white/10 focus-visible:outline-none"
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Power;
