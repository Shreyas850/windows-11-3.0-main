import React, { useEffect, useMemo, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const SPOTLIGHT_SIZE = 7000;

/**
 * Easter egg: closing the window with the power menu turns the desktop into a
 * dark room with a flashlight, and the switch to turn the lights back on is
 * hidden somewhere on screen.
 */
export default function Torch({ input, setInput }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { damping: 20, stiffness: 300, mass: 0.5 });
  const smoothY = useSpring(mouseY, { damping: 20, stiffness: 300, mass: 0.5 });

  const [showTorch, setShowTorch] = useState(false);
  const [showIntermediate, setShowIntermediate] = useState(false);
  const [switchPosition, setSwitchPosition] = useState({ top: "50%", left: "50%" });
  const audio = useMemo(() => new Audio("/audio/switch.mp3"), []);

  useEffect(() => () => audio.pause(), [audio]);

  useEffect(() => {
    if (input !== "close") {
      setShowIntermediate(false);
      setShowTorch(false);
      return undefined;
    }

    setShowIntermediate(true);
    setSwitchPosition({
      top: `${Math.floor(Math.random() * Math.max(60, window.innerHeight - 120)) + 40}px`,
      left: `${Math.floor(Math.random() * Math.max(60, window.innerWidth - 120)) + 40}px`,
    });

    const timer = window.setTimeout(() => {
      setShowIntermediate(false);
      setShowTorch(true);
    }, 3000);

    return () => window.clearTimeout(timer);
  }, [input]);

  useEffect(() => {
    if (!showTorch) return undefined;

    const manageMouseMove = (event) => {
      mouseX.set(event.clientX - SPOTLIGHT_SIZE / 2);
      mouseY.set(event.clientY - SPOTLIGHT_SIZE / 2);
    };

    window.addEventListener("mousemove", manageMouseMove);
    return () => window.removeEventListener("mousemove", manageMouseMove);
  }, [showTorch, mouseX, mouseY]);

  if (!showIntermediate && !showTorch) return null;

  return (
    <main className="cursor-custom">
      {showIntermediate && (
        <div
          role="status"
          className="fixed inset-0 z-[70] flex flex-col items-center justify-center gap-2 bg-white px-6 text-center text-3xl font-bold text-black sm:text-5xl"
        >
          why would you close the window :C
          <span className="block text-xl sm:text-3xl">
            now find the switch and open the window AGAIN!!!
          </span>
        </div>
      )}

      {showTorch && (
        <>
          <motion.div
            aria-hidden="true"
            style={{
              zIndex: 80,
              left: smoothX,
              top: smoothY,
              height: SPOTLIGHT_SIZE,
              width: SPOTLIGHT_SIZE,
              position: "fixed",
              pointerEvents: "none",
              background:
                "radial-gradient(circle at 50% 50%, rgba(20,20,20,0) 0%, rgba(20,20,20,0.4) 1.25%, rgba(20,20,20,0.6) 1.5%, rgba(20,20,20,0.9) 1.875%, rgba(20,20,20,1) 2.5%, rgba(20,20,20,1) 100%)",
            }}
          />
          <div className="fixed inset-0 z-[85]">
            <button
              type="button"
              aria-label="Find the switch to reopen the window"
              className="absolute h-10 w-10 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
              style={switchPosition}
              onClick={() => {
                audio.play().catch(() => {});
                setInput(null);
              }}
            >
              <img src="/images/apps/switch.png" alt="" className="h-10 w-10" />
            </button>
          </div>
        </>
      )}
    </main>
  );
}
