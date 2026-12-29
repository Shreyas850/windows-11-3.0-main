import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import Explorer from "../components/apps/Explorer";
import Taskbar from "../components/layout/Taskbar";
import RightClick from "../components/utilities/RightClick";
import StartMenu from "../components/layout/StartMenu";
import Browser from "../components/apps/Browser";
import Calculator from "../components/apps/Calculator";
import VsCode from "../components/apps/VsCode";
import Slider from "../components/utilities/Slider";
import RecycleBin from "../components/apps/RecycleBin";
import Apps from "../components/apps/Apps";
import Torch from "../components/apps/Torch";
import ErrorBoundary from "../components/ErrorBoundary";
import appsData from "../data/data";

const CLOSED_WINDOWS = {
  menu: false,
  start: false,
  explorer: false,
  browser: false,
  calculator: false,
  vscode: false,
  recycle: false,
  app: false,
};

const SLEEP_IMAGES = [
  "/images/fun/1.gif",
  "/images/fun/2.jpg",
  "/images/fun/3.jpg",
  "/images/fun/4.jpg",
];

const isTouchDevice = () =>
  typeof window !== "undefined" &&
  window.matchMedia &&
  window.matchMedia("(hover: none)").matches;

function Main() {
  const constraintsRef = useRef(null);
  const [isSleeping, setIsSleeping] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);
  const [actionType, setActionType] = useState(null);
  const [windows, setWindows] = useState(CLOSED_WINDOWS);
  const [aboutMe, setAboutMe] = useState(null);
  const [requestedPage, setRequestedPage] = useState(null);
  const [input, setInput] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    document.title = "Shreyas · Windows 11 Portfolio";
  }, []);

  const toggleWindow = useCallback((windowName, payload = null) => {
    setWindows((current) => ({
      ...CLOSED_WINDOWS,
      [windowName]: !current[windowName],
    }));

    // Reset the Explorer view when it is opened from the desktop/taskbar so it
    // does not get stuck on the "Home" page opened earlier.
    if (windowName === "explorer") {
      setAboutMe(payload === true ? true : null);
      setRequestedPage(payload && typeof payload === "object" ? payload.page ?? null : null);
    }
    if (windowName === "app") setInput(payload);
  }, []);

  const launchApp = useCallback(
    (app) => toggleWindow(app.action, app.subAction ?? null),
    [toggleWindow]
  );

  const closeStartMenu = useCallback(() => {
    setWindows((current) => (current.start ? { ...current, start: false } : current));
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") closeStartMenu();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [closeStartMenu]);

  useEffect(() => {
    if (!isSleeping) return undefined;
    const timer = window.setTimeout(() => setCurrentImageIndex((index) => (index + 1) % SLEEP_IMAGES.length), 5000);
    return () => window.clearTimeout(timer);
  }, [isSleeping, currentImageIndex]);

  function handleFadeOutClick() {
    setFadeOut(true);
    window.setTimeout(() => {
      setIsSleeping(false);
      setFadeOut(false);
    }, 1000);
  }

  const touchDevice = useMemo(isTouchDevice, []);

  const openFromDesktop = (app) => {
    if (touchDevice) launchApp(app);
  };

  return (
    <>
      {isSleeping && (
        <div
          className={`fixed inset-0 z-[60] flex h-full w-full items-center justify-center bg-black transition-opacity duration-1000 ease-in-out ${
            fadeOut ? "opacity-0" : "opacity-100"
          }`}
          onClick={handleFadeOutClick}
          role="button"
          tabIndex={0}
          aria-label="Wake the computer"
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") handleFadeOutClick();
          }}
        >
          {actionType === "sleep" && (
            <div className="flex flex-col items-center justify-center gap-4 text-white">
              <img
                src={SLEEP_IMAGES[currentImageIndex]}
                alt=""
                className="h-64 w-64 rounded-lg object-cover shadow-lg"
              />
              <div>Windows is now sleeping 💤</div>
              <audio src="/audio/sleep.mp3" autoPlay loop />
              <audio src="/audio/lullaby.mp3" autoPlay loop />
            </div>
          )}
          {actionType === "shutdown" && (
            <div className="flex flex-col items-center justify-center gap-4 text-white">
              <img
                src="/images/fun/xp.jpg"
                alt=""
                className="h-1/2 w-1/2 rounded-lg object-cover shadow-lg"
              />
              <div>BYE BYE 👋🏻</div>
              <audio src="/audio/shutdown.mp3" autoPlay />
            </div>
          )}
        </div>
      )}

      <Torch input={input} setInput={setInput} />

      <div className="relative h-screen" ref={constraintsRef}>
        <div className="absolute left-0 top-0 z-10 h-full w-full text-white">
          <RightClick option={true} onBackgroundClick={closeStartMenu} />

          <div
            className="absolute left-2 top-2 grid max-h-[82vh] grid-flow-col gap-2"
            style={{ gridTemplateRows: "repeat(7, minmax(0, 1fr))" }}
          >
            {appsData.map((app) => (
              <motion.div
                key={app.id}
                drag
                dragConstraints={constraintsRef}
                dragMomentum={false}
                className="touch-none"
              >
                <div
                  role="button"
                  tabIndex={0}
                  aria-label={`Open ${app.name}`}
                  title={app.name}
                  className="flex h-full w-[5.5em] cursor-pointer flex-col items-center justify-center rounded-md p-2 hover:bg-white hover:bg-opacity-20 focus-visible:bg-white focus-visible:bg-opacity-20"
                  onDoubleClick={() => launchApp(app)}
                  onClick={() => openFromDesktop(app)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      launchApp(app);
                    }
                  }}
                >
                  <img
                    src={app.icon}
                    alt=""
                    className={app.size}
                    draggable="false"
                    onDragStart={(event) => event.preventDefault()}
                  />
                  <div
                    className={`select-none text-balance text-center text-sm ${
                      app.name === "Recycle Bin" ? "pt-0" : "pt-2"
                    }`}
                  >
                    {app.name}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="absolute left-0 top-0 flex h-full w-full items-center justify-center">
          <StartMenu
            isStartOpen={windows.start}
            toggleStart={() => toggleWindow("start")}
            onLaunch={launchApp}
            setInput={setInput}
            setIsSleeping={setIsSleeping}
            setActionType={setActionType}
          />
          <ErrorBoundary title="Browser">
            <Browser
              isAppOpen={windows.browser}
              toggleBrowser={() => toggleWindow("browser")}
            />
          </ErrorBoundary>
          <ErrorBoundary title="File Explorer">
            <Explorer
              isExplorerOpen={windows.explorer}
              toggleExplorer={(payload) => toggleWindow("explorer", payload ?? null)}
              aboutMe={aboutMe}
              requestedPage={requestedPage}
            />
          </ErrorBoundary>
          <ErrorBoundary title="Recycle Bin">
            <RecycleBin
              isRecycleOpen={windows.recycle}
              toggleRecycle={() => toggleWindow("recycle")}
            />
          </ErrorBoundary>
          <ErrorBoundary title="Calculator">
            <Calculator
              isAppOpen={windows.calculator}
              toggleCalculator={() => toggleWindow("calculator")}
            />
          </ErrorBoundary>
          <ErrorBoundary title="VS Code">
            <VsCode
              isAppOpen={windows.vscode}
              toggleVsCode={() => toggleWindow("vscode")}
            />
          </ErrorBoundary>
          <ErrorBoundary title="App">
            <Apps
              isAppOpen={windows.app}
              toggleApp={() => toggleWindow("app")}
              input={input}
              onLaunch={launchApp}
            />
          </ErrorBoundary>
        </div>

        <Taskbar
          toggleStart={() => toggleWindow("start")}
          toggleExplorer={() => toggleWindow("explorer", null)}
          toggleBrowser={() => toggleWindow("browser")}
          openWindows={windows}
        />
      </div>

      <Slider
        isMenuOpen={windows.menu}
        toggleMenu={() => toggleWindow("menu")}
      />
    </>
  );
}

export default Main;
