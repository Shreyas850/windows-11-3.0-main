import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const USER_NAME = "Shreyas";

/**
 * Demo sign-in screen.
 *
 * There used to be a hard-coded password here, which is neither secure (it is
 * shipped to the browser) nor useful for a portfolio. Any password now unlocks
 * the desktop, matching what the README has always promised.
 */
function Login() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = (event) => {
    event.preventDefault();

    if (!password.trim()) {
      setError("Type anything (really) and press Enter.");
      return;
    }

    navigate(`/${USER_NAME}`);
  };

  return (
    <div className="flex h-full w-full flex-col items-center justify-center px-6 text-white">
      <div className="mb-4 h-32 w-32 overflow-hidden rounded-full bg-gray-800 shadow-lg ring-1 ring-white/20">
        <img
          src="/profile.jpg"
          alt=""
          className="h-full w-full object-cover"
          draggable="false"
        />
      </div>

      <h1 className="mb-1 text-3xl font-semibold">{USER_NAME}</h1>
      <p className="mb-6 text-sm text-white/60">Windows 11 Portfolio</p>

      <form
        onSubmit={handleLogin}
        className="flex w-full max-w-xs flex-col items-center"
        noValidate
      >
        <label htmlFor="login-password" className="sr-only">
          Password
        </label>
        <input
          id="login-password"
          type="password"
          placeholder="Password"
          autoComplete="off"
          value={password}
          onChange={(event) => {
            setPassword(event.target.value);
            setError("");
          }}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "login-error" : undefined}
          className={`w-full border-b-2 bg-white/20 px-4 py-2 text-center text-white outline-none transition-colors placeholder:text-gray-300 ${
            error ? "border-red-500" : "border-white/50 focus:border-blue-400"
          }`}
          autoFocus
        />

        <button
          type="submit"
          className="mt-4 rounded-md bg-white/20 px-5 py-2 text-sm transition-colors hover:bg-white/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-400"
        >
          Sign in
        </button>

        <p
          id="login-error"
          role="status"
          aria-live="polite"
          className={`mt-3 text-center text-sm ${error ? "text-red-300" : "text-white/60"}`}
        >
          {error || "Any password works — it is a portfolio, not a bank."}
        </p>
      </form>
    </div>
  );
}

export default Login;
