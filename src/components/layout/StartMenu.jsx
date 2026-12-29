import React, { useEffect, useMemo, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import Power from "../utilities/Power";
import { generateInitials } from "../user/UserProfile";
import { pinnedApps, recommendedApps } from "../../data/data";

function StartMenu({
  toggleStart,
  isStartOpen,
  onLaunch,
  setInput,
  setIsSleeping,
  setActionType,
}) {
  const { name } = useParams();
  const [query, setQuery] = useState("");
  const searchRef = useRef(null);

  useEffect(() => {
    if (isStartOpen) searchRef.current?.focus();
    else setQuery("");
  }, [isStartOpen]);

  const filteredApps = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return pinnedApps;
    return pinnedApps.filter((app) => app.name.toLowerCase().includes(term));
  }, [query]);

  const handleLaunch = (app) => {
    setQuery("");
    onLaunch(app);
  };

  const handleSearchKeyDown = (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      if (filteredApps.length > 0) handleLaunch(filteredApps[0]);
    }
    if (event.key === "Escape") {
      setQuery("");
      toggleStart();
    }
  };

  return (
    <section
      id="w11-start-section"
      aria-label="Start menu"
      aria-hidden={!isStartOpen}
      className={`z-50 bg-neutral-800/95 backdrop-blur-md ${
        isStartOpen ? "bottom-16" : "bottom-[-800px]"
      }`}
    >
      <div className="input-div-start">
        <input
          type="text"
          ref={searchRef}
          id="cerca-input-start"
          placeholder="Search for apps"
          aria-label="Search apps"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={handleSearchKeyDown}
          disabled={!isStartOpen}
        />
      </div>

      <div className="padding-start max-h-[55vh] overflow-y-auto">
        <div id="apps-container">
          <div className="app-container-header">
            <span>{query ? "Results" : "Pinned"}</span>
            <div>
              <span>All apps</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="rgba(0, 0, 0, 1)"
                aria-hidden="true"
              >
                <path d="M10.707 17.707 16.414 12l-5.707-5.707-1.414 1.414L13.586 12l-4.293 4.293z"></path>
              </svg>
            </div>
          </div>

          <div id="second-app-container">
            {filteredApps.map((app) => (
              <button
                type="button"
                className="app-icon"
                key={app.id}
                onClick={() => handleLaunch(app)}
                title={app.name}
              >
                <img src={app.icon} alt="" loading="lazy" />
                <span>{app.name}</span>
              </button>
            ))}
          </div>

          {filteredApps.length === 0 && (
            <p className="px-2 py-6 text-center text-sm text-neutral-400">
              No apps match “{query}”.
            </p>
          )}
        </div>

        {!query && (
          <div id="article-div">
            <div className="app-container-header">
              <span>Recommended</span>
            </div>
            <div id="article-container">
              {recommendedApps.map((app) => (
                <button
                  type="button"
                  className="recent text-left"
                  key={app.id}
                  onClick={() => handleLaunch(app)}
                >
                  <div>
                    <img src={app.icon} alt="" loading="lazy" />
                  </div>
                  <div>
                    <div>{app.name}</div>
                    <div>{app.description}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div id="footer-start-section">
        <div className="nome-utente-start-section">
          <div className="avatar placeholder">
            <div className="bg-blue-500 text-white rounded-full w-8">
              {name && (
                <div className="text-white text-xl font-normal">
                  {generateInitials(name)}
                </div>
              )}
            </div>
          </div>
          <div>{name ? <div className="capitalize">{name}</div> : "User"}</div>
        </div>
        <div className="spegni-pc-start-section">
          <Power
            toggleStart={toggleStart}
            setInput={setInput}
            setIsSleeping={setIsSleeping}
            setActionType={setActionType}
          />
        </div>
      </div>
    </section>
  );
}

export default StartMenu;
