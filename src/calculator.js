/**
 * Calculator - core arithmetic logic module.
 *
 * Keeps a running result and pending operator so callers can chain
 * operations the same way a pocket calculator works:
 *   press 3, press +, press 5, press = → 8
 */
class Calculator {
  constructor() {
    this.reset();
  }

  /** Restore the calculator to its initial state. */
  reset() {
    this.displayValue = '0';
    this.firstOperand = null;
    this.operator = null;
    this.waitingForSecondOperand = false;
    this.justEvaluated = false;
  }

  /** True when the display shows a non-numeric error string. */
  get isError() {
    return this.displayValue === 'Error';
  }

  /**
   * Append a digit (0-9) to the current display value.
   * If we are waiting for a second operand the display is replaced.
   */
  inputDigit(digit) {
    if (this.isError || this.justEvaluated) {
      this.displayValue = String(digit);
      this.justEvaluated = false;
      return;
    }
    if (this.waitingForSecondOperand) {
      this.displayValue = String(digit);
      this.waitingForSecondOperand = false;
    } else {
      this.displayValue =
        this.displayValue === '0' ? String(digit) : this.displayValue + digit;
    }
  }

  /**
   * Add or remove a decimal point.
   * A decimal is only added when one is not already present.
   */
  inputDecimal() {
    if (this.isError || this.justEvaluated) {
      this.displayValue = '0.';
      this.justEvaluated = false;
      return;
    }
    if (this.waitingForSecondOperand) {
      this.displayValue = '0.';
      this.waitingForSecondOperand = false;
      return;
    }
    if (!this.displayValue.includes('.')) {
      this.displayValue += '.';
    }
  }

  /**
   * Toggle the sign of the current display value (positive ↔ negative).
   */
  toggleSign() {
    if (this.isError || this.displayValue === '0') return;
    this.justEvaluated = false;
    this.displayValue = String(-parseFloat(this.displayValue));
  }

  /**
   * Convert the current display value to a percentage (÷ 100).
   */
  inputPercent() {
    if (this.isError) return;
    this.justEvaluated = false;
    const value = parseFloat(this.displayValue);
    this.displayValue = String(value / 100);
  }

  /**
   * Handle an operator press (+, −, ×, ÷).
   *
   * If there is already a pending operation, it is evaluated first
   * (chained calculation), and the result becomes the new first operand.
   */
  handleOperator(nextOperator) {
    this.justEvaluated = false;
    const inputValue = parseFloat(this.displayValue);

    if (this.operator && this.waitingForSecondOperand) {
      // Allow changing the operator before entering the second operand.
      this.operator = nextOperator;
      return;
    }

    if (this.firstOperand === null) {
      this.firstOperand = inputValue;
    } else if (this.operator) {
      const result = Calculator.calculate(
        this.firstOperand,
        inputValue,
        this.operator,
      );
      this.displayValue = Calculator.formatResult(result);
      this.firstOperand = parseFloat(this.displayValue);
    }

    this.waitingForSecondOperand = true;
    this.operator = nextOperator;
  }

  /**
   * Evaluate the pending operation (the "=" key).
   * After evaluation the calculator is ready for a new calculation.
   */
  evaluate() {
    if (this.operator === null || this.waitingForSecondOperand) return;

    const inputValue = parseFloat(this.displayValue);
    const result = Calculator.calculate(
      this.firstOperand,
      inputValue,
      this.operator,
    );
    this.displayValue = Calculator.formatResult(result);
    this.firstOperand = null;
    this.operator = null;
    this.waitingForSecondOperand = false;
    this.justEvaluated = true;
  }

  // ── static helpers ────────────────────────────────────────────────

  /**
   * Perform a single binary arithmetic operation.
   * Returns Infinity for division by zero so the UI can display "Error".
   */
  static calculate(a, b, op) {
    switch (op) {
      case '+':
        return a + b;
      case '-':
        return a - b;
      case '*':
        return a * b;
      case '/':
        return b === 0 ? Infinity : a / b;
      default:
        return b;
    }
  }

  /**
   * Format a numeric result for display.
   * - Caps decimal places at 10 to avoid floating-point noise.
   * - Returns "Error" for non-finite values (Infinity, NaN).
   */
  static formatResult(value) {
    if (!Number.isFinite(value)) return 'Error';
    return String(parseFloat(value.toFixed(10)));
  }
}

// Support both Node (tests) and browser environments.
if (typeof module !== 'undefined' && module.exports) {
  module.exports = Calculator;
}
