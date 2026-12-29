import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

const FALLBACK_FACTS = [
  "A day on Venus is longer than a year on Venus.",
  "Honey never spoils — edible jars have been found in ancient tombs.",
  "Octopuses have three hearts and blue blood.",
  "The first computer bug was an actual moth, taped into a logbook in 1947.",
  "Bananas are berries, but strawberries are not.",
  "There are more possible chess games than atoms in the observable universe.",
];

export default function Slider({ isMenuOpen, toggleMenu }) {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [funFact, setFunFact] = useState(FALLBACK_FACTS[0]);

  useEffect(() => {
    const updateTime = () => setCurrentTime(new Date());
    const intervalID = window.setInterval(updateTime, 1000);
    return () => window.clearInterval(intervalID);
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    const fetchFunFact = async () => {
      try {
        const response = await fetch(
          "https://uselessfacts.jsph.pl/api/v2/facts/random?language=en",
          { signal: controller.signal }
        );
        if (!response.ok) throw new Error(`Request failed: ${response.status}`);
        const data = await response.json();
        if (data?.text) setFunFact(data.text);
      } catch (error) {
        if (error.name !== "AbortError") {
          // The third-party fact API is optional: fall back to a local list.
          setFunFact(FALLBACK_FACTS[Math.floor(Math.random() * FALLBACK_FACTS.length)]);
        }
      }
    };

    fetchFunFact();
    const intervalID = window.setInterval(fetchFunFact, 30000);

    return () => {
      controller.abort();
      window.clearInterval(intervalID);
    };
  }, []);

  const formatDate = (date) =>
    date.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });

  const formatTime = (time) =>
    time.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false });

  return (
    <motion.nav
      aria-label="Lock screen"
      transition={{ type: "spring", damping: 200, stiffness: 1000 }}
      initial={{ y: "-100%" }}
      animate={{ y: isMenuOpen ? "0%" : "-110%" }}
      className="fixed inset-0 z-50 h-full w-full"
      style={{
        backgroundImage:
          "radial-gradient(circle at 25% 20%, rgba(96,165,250,0.35), transparent 55%), linear-gradient(160deg,#0b1220,#131a2e 55%,#080d18)",
      }}
    >
      <button
        type="button"
        aria-label="Close lock screen"
        className="absolute inset-0 h-full w-full cursor-default"
        onClick={toggleMenu}
        tabIndex={isMenuOpen ? 0 : -1}
      />

      <div className="pointer-events-none relative flex h-full flex-col items-center justify-center px-4 text-white">
        <div className="pointer-events-auto flex flex-col items-center">
          <div className="text-6xl font-bold tabular-nums sm:text-8xl">
            {formatTime(currentTime)}
          </div>
          <div className="mt-3 text-xl font-semibold sm:text-3xl">
            {formatDate(currentTime)}
          </div>

          <div className="mt-20 flex w-full max-w-md flex-col items-center rounded-2xl bg-white/5 px-6 py-5 text-center ring-1 ring-white/10">
            <span className="text-sm uppercase tracking-[0.2em] text-white/50">
              Did you know?
            </span>
            <div className="mt-3 min-h-[3rem] text-base text-white/90">{funFact}</div>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 top-0 flex justify-between p-6 sm:p-12">
        <a
          href="https://google.com"
          className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full text-white hover:bg-white/10"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open Google"
        >
          <span className="material-symbols-outlined">search</span>
        </a>
        <a
          href="https://github.com/Shreyas850"
          className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full text-white hover:bg-white/10"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open GitHub"
        >
          <span className="material-symbols-outlined">code</span>
        </a>
      </div>
    </motion.nav>
  );
}
