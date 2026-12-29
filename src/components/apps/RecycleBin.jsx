import React, { useRef, useState } from "react";
import Draggable from "react-draggable";
import TitleBar from "../layout/TitleBar";
import { useDragBounds } from "../../hooks/useViewport";

const INITIAL_ITEMS = [
  { id: 1, name: "todo-final-FINAL-v2.txt", deleted: "Yesterday", size: "2 KB" },
  { id: 2, name: "old-portfolio.html", deleted: "3 days ago", size: "48 KB" },
  { id: 3, name: "screenshot-2024.png", deleted: "Last week", size: "1.4 MB" },
  { id: 4, name: "node_modules-backup.zip", deleted: "Last month", size: "312 MB" },
  { id: 5, name: "definitely-not-a-virus.exe", deleted: "Last month", size: "976 KB" },
];

export default function RecycleBin({ isRecycleOpen, toggleRecycle }) {
  const nodeRef = useRef(null);
  const bounds = useDragBounds(832, 480);
  const [items, setItems] = useState(INITIAL_ITEMS);
  const [lastAction, setLastAction] = useState("");

  const restore = (item) => {
    setItems((current) => current.filter((entry) => entry.id !== item.id));
    setLastAction(`Restored “${item.name}”`);
  };

  const emptyBin = () => {
    setItems([]);
    setLastAction("Recycle Bin emptied");
  };

  if (!isRecycleOpen) {
    return <div className="hidden" aria-hidden="true" />;
  }

  return (
    <div className="pointer-events-none absolute z-30 h-screen w-full">
      <Draggable handle=".title-bar" nodeRef={nodeRef} bounds={bounds}>
        <div
          ref={nodeRef}
          role="dialog"
          aria-label="Recycle Bin"
          className="window pointer-events-auto flex h-[min(30rem,calc(100vh-6rem))] w-[min(52rem,calc(100vw-1rem))] flex-col overflow-hidden rounded-xl border-[1.5px] border-neutral-700 bg-neutral-900 text-white"
        >
          <TitleBar
            title="Recycle Bin"
            icon="/images/apps/recyclebin.png"
            onClose={toggleRecycle}
            onMinimize={toggleRecycle}
          />

          <div className="flex h-12 shrink-0 items-center gap-2 border-b-[1.5px] border-neutral-700 bg-neutral-800 px-3 text-xs">
            <span className="material-symbols-outlined mr-1 text-xl opacity-60" aria-hidden="true">
              delete
            </span>
            <button
              type="button"
              disabled={items.length === 0}
              onClick={() => {
                setItems([]);
                setLastAction("All items restored");
              }}
              className="rounded-md px-3 py-1.5 hover:bg-neutral-700 disabled:opacity-40 disabled:hover:bg-transparent"
            >
              Restore all items
            </button>
            <button
              type="button"
              disabled={items.length === 0}
              onClick={emptyBin}
              className="rounded-md px-3 py-1.5 hover:bg-red-700/80 disabled:opacity-40 disabled:hover:bg-transparent"
            >
              Empty Recycle Bin
            </button>
            <span className="ml-auto text-neutral-400">{lastAction}</span>
          </div>

          <div className="grid shrink-0 grid-cols-[1fr_10rem_7rem_6rem] border-b-[1.5px] border-neutral-700 px-4 py-2 text-xs text-neutral-400">
            <span>Name</span>
            <span>Date deleted</span>
            <span>Size</span>
            <span className="text-right">Actions</span>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto">
            {items.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center gap-2 text-sm text-neutral-400">
                <span className="material-symbols-outlined text-4xl opacity-60" aria-hidden="true">
                  eco
                </span>
                This folder is empty.
              </div>
            ) : (
              <ul>
                {items.map((item) => (
                  <li
                    key={item.id}
                    className="grid grid-cols-[1fr_10rem_7rem_6rem] items-center border-b border-neutral-800 px-4 py-2 text-sm hover:bg-neutral-800/70"
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <span className="material-symbols-outlined text-lg opacity-50" aria-hidden="true">
                        description
                      </span>
                      <span className="truncate">{item.name}</span>
                    </span>
                    <span className="text-xs text-neutral-400">{item.deleted}</span>
                    <span className="text-xs text-neutral-400">{item.size}</span>
                    <button
                      type="button"
                      onClick={() => restore(item)}
                      className="justify-self-end rounded-md px-2 py-1 text-xs text-sky-300 hover:bg-sky-500/20"
                    >
                      Restore
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="flex h-6 shrink-0 items-center border-t border-neutral-700 px-3 text-xs text-neutral-400">
            {items.length} item{items.length === 1 ? "" : "s"}
          </div>
        </div>
      </Draggable>
    </div>
  );
}
