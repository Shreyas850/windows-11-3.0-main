import {
  CalculatorError,
  evaluateExpression,
  formatNumber,
} from "./calculator";

describe("evaluateExpression", () => {
  it("evaluates the four basic operations", () => {
    expect(evaluateExpression("2+3")).toBe(5);
    expect(evaluateExpression("10 - 4")).toBe(6);
    expect(evaluateExpression("6*7")).toBe(42);
    expect(evaluateExpression("9/3")).toBe(3);
  });

  it("respects operator precedence and parentheses", () => {
    expect(evaluateExpression("2+3*4")).toBe(14);
    expect(evaluateExpression("(2+3)*4")).toBe(20);
    expect(evaluateExpression("2*(3+(4-1))")).toBe(12);
  });

  it("supports decimals, percentages and powers", () => {
    expect(evaluateExpression("0.1+0.2")).toBeCloseTo(0.3, 10);
    expect(evaluateExpression("50%20")).toBe(10);
    expect(evaluateExpression("2^10")).toBe(1024);
  });

  it("supports unary signs", () => {
    expect(evaluateExpression("-5+2")).toBe(-3);
    expect(evaluateExpression("3*-2")).toBe(-6);
  });

  it("rejects invalid input instead of executing arbitrary code", () => {
    expect(() => evaluateExpression("alert(1)")).toThrow(CalculatorError);
    expect(() => evaluateExpression("2+")).toThrow(CalculatorError);
    expect(() => evaluateExpression("(1+2")).toThrow(CalculatorError);
    expect(() => evaluateExpression("4/0")).toThrow(CalculatorError);
    expect(() => evaluateExpression("")).toThrow(CalculatorError);
    expect(() => evaluateExpression("1..2")).toThrow(CalculatorError);
  });
});

describe("formatNumber", () => {
  it("keeps results readable", () => {
    expect(formatNumber(0.1 + 0.2)).toBe("0.3");
    expect(formatNumber(-0)).toBe("0");
    expect(formatNumber(42)).toBe("42");
  });

  it("falls back to exponential notation for very long numbers", () => {
    expect(formatNumber(123456789012345)).toContain("e");
  });
});
