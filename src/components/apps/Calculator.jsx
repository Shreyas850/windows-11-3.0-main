import React, { useCallback, useEffect, useRef, useState } from "react";
import Draggable from "react-draggable";
import TitleBar from "../layout/TitleBar";
import { useDragBounds } from "../../hooks/useViewport";
import {
  CalculatorError,
  evaluateExpression,
  formatNumber,
} from "../../utils/calculator";

const BUTTONS = [
  { label: "AC", value: "clear", kind: "function", aria: "Clear" },
  { label: "⌫", value: "backspace", kind: "function", aria: "Backspace" },
  { label: "%", value: "%", kind: "function" },
  { label: "÷", value: "/", kind: "operator", aria: "Divide" },
  { label: "7", value: "7", kind: "number" },
  { label: "8", value: "8", kind: "number" },
  { label: "9", value: "9", kind: "number" },
  { label: "×", value: "*", kind: "operator", aria: "Multiply" },
  { label: "4", value: "4", kind: "number" },
  { label: "5", value: "5", kind: "number" },
  { label: "6", value: "6", kind: "number" },
  { label: "−", value: "-", kind: "operator", aria: "Subtract" },
  { label: "1", value: "1", kind: "number" },
  { label: "2", value: "2", kind: "number" },
  { label: "3", value: "3", kind: "number" },
  { label: "+", value: "+", kind: "operator", aria: "Add" },
  { label: "±", value: "negate", kind: "function", aria: "Toggle sign" },
  { label: "0", value: "0", kind: "number" },
  { label: ".", value: ".", kind: "number", aria: "Decimal point" },
  { label: "=", value: "equals", kind: "equal", aria: "Equals" },
];

const KEYBOARD_MAP = {
  "*": "*",
  x: "*",
  "/": "/",
  "+": "+",
  "-": "-",
  "%": "%",
  ".": ".",
  ",": ".",
  "(": "(",
  ")": ")",
  Enter: "equals",
  "=": "equals",
  Backspace: "backspace",
  Delete: "clear",
  Escape: "clear",
};

const MAX_INPUT_LENGTH = 40;

export default function Calculator({ isAppOpen, toggleCalculator }) {
  const calculatorRef = useRef(null);
  const bounds = useDragBounds(352, 560);
  const [expression, setExpression] = useState("");
  const [message, setMessage] = useState({ type: "hint", text: "Am I right? 😎" });
  const [justEvaluated, setJustEvaluated] = useState(false);

  const handleButton = useCallback((value) => {
    setMessage({ type: "hint", text: "Am I right? 😎" });

    if (value === "clear") {
      setExpression("");
      setJustEvaluated(false);
      return;
    }

    if (value === "backspace") {
      setJustEvaluated(false);
      setExpression((current) => current.slice(0, -1));
      return;
    }

    if (value === "negate") {
      setJustEvaluated(false);
      setExpression((current) => {
        if (!current) return "-";
        return current.startsWith("-") ? current.slice(1) : `-${current}`;
      });
      return;
    }

    if (value === "equals") {
      try {
        const result = evaluateExpression(expression);
        setExpression(formatNumber(result));
        setMessage({ type: "result", text: "Am I right? 😎" });
        setJustEvaluated(true);
      } catch (error) {
        setMessage({
          type: "error",
          text:
            error instanceof CalculatorError
              ? error.message
              : "That calculation failed",
        });
        setJustEvaluated(false);
      }
      return;
    }

    setExpression((current) => {
      // A fresh number after "=" starts a new calculation.
      if (justEvaluated && /[0-9.]/.test(value)) return value;

      if (current.length >= MAX_INPUT_LENGTH) return current;

      // Avoid invalid starts like "*5" and stacked operators like "++" or "*/".
      if (current === "" && /[+*/%^]/.test(value)) return current;
      if (/[+\-*/%^]$/.test(current) && /[+*/%^]/.test(value) && value !== "-") {
        return current.slice(0, -1) + value;
      }

      return current + value;
    });
    setJustEvaluated(false);
  }, [expression, justEvaluated]);

  useEffect(() => {
    if (!isAppOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) {
        return;
      }

      const key = KEYBOARD_MAP[event.key] ?? event.key;

      if (/^[0-9]$/.test(key)) {
        event.preventDefault();
        handleButton(key);
        return;
      }

      if (key === "^") {
        event.preventDefault();
        handleButton("^");
        return;
      }

      if (KEYBOARD_MAP[event.key] || ["*", "/", "+", "-", "%", ".", "(", ")"].includes(key)) {
        event.preventDefault();
        handleButton(key);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isAppOpen, handleButton]);

  const display = expression || "0";

  return (
    <div
      className={`${isAppOpen ? "" : "hidden"} z-30 w-full h-screen pointer-events-none absolute`}
      aria-hidden={!isAppOpen}
    >
      <Draggable handle=".title-bar" nodeRef={calculatorRef} bounds={bounds}>
        <div
          ref={calculatorRef}
          role="dialog"
          aria-label="Calculator"
          className="window pointer-events-auto w-[min(22rem,calc(100vw-1rem))] overflow-hidden rounded-xl border-[1.5px] border-neutral-700 bg-neutral-900 shadow-2xl"
        >
          <TitleBar title="Calculator" onClose={toggleCalculator} onMinimize={toggleCalculator} />

          <div className="p-3 text-white select-none">
            <div className="mb-3 rounded-lg bg-black/40 px-4 py-3 text-right">
              <div
                className="truncate text-xs text-neutral-400"
                style={{ minHeight: "1rem" }}
                aria-live="polite"
              >
                {message.type === "error" ? (
                  <span className="text-red-400">{message.text}</span>
                ) : (
                  message.text
                )}
              </div>
              <output
                aria-label="Calculator display"
                className="block truncate text-3xl font-light tabular-nums"
                style={{ direction: "ltr" }}
              >
                {display}
              </output>
            </div>

            <div className="grid grid-cols-4 gap-2">
              {BUTTONS.map((button) => {
                const styles = {
                  function: "bg-neutral-700 hover:bg-neutral-600 text-white",
                  number: "bg-neutral-800 hover:bg-neutral-700 text-white",
                  operator: "bg-neutral-700 hover:bg-neutral-600 text-amber-200",
                  equal: "bg-blue-600 hover:bg-blue-500 text-white",
                }[button.kind];

                return (
                  <button
                    key={button.label}
                    type="button"
                    aria-label={button.aria ?? button.label}
                    onClick={() => handleButton(button.value)}
                    className={`${styles} h-12 rounded-lg text-lg font-light transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-400`}
                  >
                    {button.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </Draggable>
    </div>
  );
}
