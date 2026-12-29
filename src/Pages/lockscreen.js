import React, { useCallback, useEffect, useState } from "react";
import Login from "../components/user/Login";
import Slider from "../components/utilities/Slider";

function Lockscreen() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    document.title = "Sign in · Windows 11 Portfolio";
    const interval = window.setInterval(() => setTime(new Date()), 15000);
    return () => window.clearInterval(interval);
  }, []);

  const toggleMenu = useCallback(() => {
    setIsMenuOpen((previous) => !previous);
  }, []);

  return (
    <main className="relative h-screen w-full overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at 30% 20%, rgba(96,165,250,0.35), transparent 55%), linear-gradient(160deg,#0b1220,#131a2e 55%,#080d18)",
        }}
      />
      <div className="absolute inset-0 backdrop-blur-2xl backdrop-brightness-75" />

      <div className="absolute right-6 top-6 z-20 text-right text-white/80">
        <div className="text-2xl font-semibold tabular-nums">
          {time.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
        </div>
        <div className="text-xs">
          {time.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" })}
        </div>
      </div>

      <div className="relative z-10 flex h-full w-full flex-col items-center justify-center">
        <Login />
      </div>

      <Slider
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
        toggleMenu={toggleMenu}
      />
    </main>
  );
}

export default Lockscreen;
