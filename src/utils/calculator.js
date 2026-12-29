/**
 * A tiny, safe arithmetic evaluator.
 *
 * The calculator used to call `eval()`, which is both a security smell and
 * lets arbitrary JavaScript run from button clicks. This parser only accepts
 * numbers, the operators + - * / % ^, unary signs and parentheses.
 */

const BINARY_OPERATORS = ["+", "-", "*", "/", "%", "^"];
const ALLOWED_CHARACTERS = /^[\d+\-*/%^().\s]*$/;

export class CalculatorError extends Error {}

function tokenize(expression) {
  if (!ALLOWED_CHARACTERS.test(expression)) {
    throw new CalculatorError("Only numbers and + - * / % ^ ( ) are allowed");
  }

  const tokens = [];
  let index = 0;

  while (index < expression.length) {
    const char = expression[index];

    if (char === " ") {
      index += 1;
      continue;
    }

    if (/[0-9.]/.test(char)) {
      let literal = "";
      while (index < expression.length && /[0-9.]/.test(expression[index])) {
        literal += expression[index];
        index += 1;
      }
      if ((literal.match(/\./g) || []).length > 1 || literal === ".") {
        throw new CalculatorError(`"${literal}" is not a valid number`);
      }
      tokens.push({ type: "number", value: Number(literal) });
      continue;
    }

    if (BINARY_OPERATORS.includes(char) || char === "(" || char === ")") {
      tokens.push({ type: char === "(" || char === ")" ? "paren" : "operator", value: char });
      index += 1;
      continue;
    }

    throw new CalculatorError(`Unexpected character "${char}"`);
  }

  return tokens;
}

/**
 * Evaluates a mathematical expression and returns a number.
 * Throws a CalculatorError with a user friendly message when the input is bad.
 */
export function evaluateExpression(expression) {
  const trimmed = String(expression ?? "").trim();

  if (!trimmed) {
    throw new CalculatorError("Enter a calculation first");
  }

  const tokens = tokenize(trimmed);
  let position = 0;

  const peek = () => tokens[position];
  const next = () => tokens[position++];

  const parseExpression = () => {
    let value = parseTerm();
    let token = peek();
    while (token && token.type === "operator" && (token.value === "+" || token.value === "-")) {
      next();
      const right = parseTerm();
      value = token.value === "+" ? value + right : value - right;
      token = peek();
    }
    return value;
  };

  const parseTerm = () => {
    let value = parseFactor();
    let token = peek();
    while (token && token.type === "operator" && ["*", "/", "%"].includes(token.value)) {
      next();
      const right = parseFactor();
      if ((token.value === "/" || token.value === "%") && right === 0) {
        throw new CalculatorError("Can't divide by zero");
      }
      if (token.value === "*") value *= right;
      if (token.value === "/") value /= right;
      if (token.value === "%") value %= right;
      token = peek();
    }
    return value;
  };

  const parseFactor = () => {
    const base = parseUnary();
    const token = peek();
    if (token && token.type === "operator" && token.value === "^") {
      next();
      return Math.pow(base, parseFactor());
    }
    return base;
  };

  const parseUnary = () => {
    const token = peek();
    if (token && token.type === "operator" && (token.value === "-" || token.value === "+")) {
      next();
      const value = parseUnary();
      return token.value === "-" ? -value : value;
    }
    return parsePrimary();
  };

  const parsePrimary = () => {
    const token = next();
    if (!token) throw new CalculatorError("The expression is incomplete");

    if (token.type === "number") return token.value;

    if (token.value === "(") {
      const value = parseExpression();
      const closing = next();
      if (!closing || closing.value !== ")") {
        throw new CalculatorError("Missing a closing bracket");
      }
      return value;
    }

    throw new CalculatorError(`Unexpected "${token.value}"`);
  };

  const result = parseExpression();

  if (position < tokens.length) {
    throw new CalculatorError(`Unexpected "${tokens[position].value}"`);
  }

  if (!Number.isFinite(result)) {
    throw new CalculatorError("That result is not a number");
  }

  return result;
}

/**
 * Formats a number for the calculator display without floating point noise.
 */
export function formatNumber(value, maxLength = 14) {
  if (!Number.isFinite(value)) return "Error";
  if (Object.is(value, -0)) value = 0;

  const rounded = Number.parseFloat(Number(value).toPrecision(12));
  const asString = String(rounded);

  if (asString.length <= maxLength) return asString;
  return rounded.toExponential(6).replace(/\.?0+e/, "e");
}
