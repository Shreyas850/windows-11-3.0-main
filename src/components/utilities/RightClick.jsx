import React, { useEffect, useRef, useState } from "react";

const MenuItem = ({ text, onClick, showArrow = false }) => (
  <button
    type="button"
    role="menuitem"
    onClick={onClick}
    className="flex h-8 w-full items-center justify-between gap-2 rounded-md px-2 text-left text-sm hover:bg-neutral-700 focus-visible:bg-neutral-700 focus-visible:outline-none"
  >
    <span>{text}</span>
    {showArrow && (
      <span className="material-symbols-outlined rotate-[-90deg] font-extralight opacity-50" aria-hidden="true">
        expand_more
      </span>
    )}
  </button>
);

const MENU_WIDTH = 240;
const MENU_HEIGHT = 300;

function RightClick({ option, onBackgroundClick }) {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);

  const close = () => setIsOpen(false);

  const handleContextMenu = (event) => {
    if (menuRef.current?.contains(event.target)) return;
    event.preventDefault();

    setPosition({
      x:
        event.clientX + MENU_WIDTH > window.innerWidth
          ? window.innerWidth - MENU_WIDTH
          : event.clientX,
      y:
        event.clientY + MENU_HEIGHT > window.innerHeight
          ? window.innerHeight - MENU_HEIGHT
          : event.clientY,
    });
    setIsOpen(true);
  };

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const handleBackgroundClick = () => {
    close();
    onBackgroundClick?.();
  };

  return (
    <div>
      {isOpen && (
        <div
          ref={menuRef}
          role="menu"
          aria-label="Desktop context menu"
          className="context-menu menu rounded-xl border-2 border-neutral-700 bg-neutral-800 p-2 text-gray-200 shadow-2xl"
          style={{ left: position.x, top: position.y }}
        >
          <div className="w-[15rem]">
            {option ? (
              <>
                <MenuItem text="View" showArrow />
                <MenuItem text="Sort by" showArrow />
                <MenuItem text="Refresh" onClick={close} />
                <div className="divider m-0" />
                <MenuItem text="New" showArrow />
                <div className="divider m-0" />
                <MenuItem text="Display settings" />
                <MenuItem text="Personalise" />
                <MenuItem text="Show more options" />
              </>
            ) : (
              <>
                <MenuItem text="Meow" showArrow />
                <MenuItem text="Meow" showArrow />
                <MenuItem text="Meow" onClick={close} />
                <div className="divider m-0" />
                <MenuItem text="Meow" showArrow />
                <div className="divider m-0" />
                <MenuItem text="Meow" />
                <MenuItem text="Meow" />
                <MenuItem text="Meow" />
              </>
            )}
          </div>
        </div>
      )}

      <div
        id="content"
        onContextMenu={handleContextMenu}
        onClick={handleBackgroundClick}
        aria-hidden="true"
        className="h-full w-full"
      />
    </div>
  );
}

export default RightClick;
