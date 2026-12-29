import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import Calculator from "./Calculator";

const renderCalculator = () =>
  render(<Calculator isAppOpen toggleCalculator={() => {}} />);

const click = (name) => fireEvent.click(screen.getByRole("button", { name }));

describe("Calculator", () => {
  it("adds two numbers", () => {
    renderCalculator();

    click("2");
    click("Add");
    click("3");
    click("Equals");

    expect(screen.getByLabelText("Calculator display")).toHaveTextContent("5");
  });

  it("respects operator precedence", () => {
    renderCalculator();

    click("2");
    click("Add");
    click("3");
    click("Multiply");
    click("4");
    click("Equals");

    expect(screen.getByLabelText("Calculator display")).toHaveTextContent("14");
  });

  it("shows a friendly error when dividing by zero", () => {
    renderCalculator();

    click("9");
    click("Divide");
    click("0");
    click("Equals");

    expect(screen.getByText(/divide by zero/i)).toBeInTheDocument();
  });

  it("clears the display", () => {
    renderCalculator();

    click("7");
    click("Clear");

    expect(screen.getByLabelText("Calculator display")).toHaveTextContent("0");
  });
});
