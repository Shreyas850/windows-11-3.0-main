import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import App from "./App";

const signIn = () => {
  render(<App />);
  fireEvent.change(screen.getByLabelText("Password"), {
    target: { value: "anything" },
  });
  fireEvent.click(screen.getByRole("button", { name: /sign in/i }));
};

describe("App", () => {
  beforeEach(() => {
    window.history.pushState({}, "", "/");
  });

  it("shows the lock screen first", () => {
    render(<App />);
    expect(screen.getByRole("heading", { name: "Shreyas" })).toBeInTheDocument();
    expect(screen.getByLabelText("Password")).toBeInTheDocument();
  });

  it("signs in with any password and shows the desktop", () => {
    signIn();
    expect(screen.getByLabelText("Start")).toBeInTheDocument();
  });

  it("opens the calculator from the start menu", () => {
    signIn();

    fireEvent.click(screen.getByLabelText("Start"));
    const search = screen.getByLabelText("Search apps");
    fireEvent.change(search, { target: { value: "calc" } });
    fireEvent.keyDown(search, { key: "Enter" });

    expect(screen.getByRole("dialog", { name: "Calculator" })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "7" }));
    fireEvent.click(screen.getByRole("button", { name: "Equals" }));

    expect(screen.getByLabelText("Calculator display")).toHaveTextContent("7");
  });
});
