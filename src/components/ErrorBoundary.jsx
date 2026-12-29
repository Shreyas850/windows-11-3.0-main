import React from "react";

/**
 * Keeps one broken app from taking down the whole desktop.
 * Without this, a single render error white-screens the portfolio.
 */
export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    // Kept as a console warning so it shows up in Vercel/sentry style logs.
    console.error(`[${this.props.title ?? "App"}] crashed:`, error, info);
  }

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <div className="pointer-events-auto absolute left-1/2 top-1/2 z-30 w-[min(24rem,90vw)] -translate-x-1/2 -translate-y-1/2 rounded-xl border border-neutral-700 bg-neutral-900 p-5 text-center text-white shadow-2xl">
        <span className="material-symbols-outlined text-3xl text-amber-300" aria-hidden="true">
          sentiment_dissatisfied
        </span>
        <h2 className="mt-2 text-lg font-semibold">
          {this.props.title ?? "This app"} ran into a problem
        </h2>
        <p className="mt-2 text-sm text-neutral-400">
          The rest of the desktop is still running.
        </p>
        <button
          type="button"
          onClick={() => this.setState({ hasError: false })}
          className="mt-4 rounded-md bg-blue-600 px-4 py-2 text-sm hover:bg-blue-500"
        >
          Try again
        </button>
      </div>
    );
  }
}
