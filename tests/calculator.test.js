const Calculator = require('../src/calculator');

describe('Calculator', () => {
  let calc;

  beforeEach(() => {
    calc = new Calculator();
  });

  // ── constructor & reset ───────────────────────────────────────────

  describe('initial state', () => {
    it('starts with displayValue "0"', () => {
      expect(calc.displayValue).toBe('0');
    });

    it('starts with no first operand', () => {
      expect(calc.firstOperand).toBeNull();
    });

    it('starts with no operator', () => {
      expect(calc.operator).toBeNull();
    });

    it('is not waiting for a second operand', () => {
      expect(calc.waitingForSecondOperand).toBe(false);
    });

    it('has justEvaluated set to false', () => {
      expect(calc.justEvaluated).toBe(false);
    });

    it('isError returns false', () => {
      expect(calc.isError).toBe(false);
    });
  });

  describe('reset()', () => {
    it('restores initial state after operations', () => {
      calc.inputDigit('5');
      calc.handleOperator('+');
      calc.inputDigit('3');
      calc.reset();

      expect(calc.displayValue).toBe('0');
      expect(calc.firstOperand).toBeNull();
      expect(calc.operator).toBeNull();
      expect(calc.waitingForSecondOperand).toBe(false);
    });
  });

  // ── inputDigit ────────────────────────────────────────────────────

  describe('inputDigit()', () => {
    it('replaces leading zero with the first non-zero digit', () => {
      calc.inputDigit('5');
      expect(calc.displayValue).toBe('5');
    });

    it('appends digits to existing value', () => {
      calc.inputDigit('1');
      calc.inputDigit('2');
      calc.inputDigit('3');
      expect(calc.displayValue).toBe('123');
    });

    it('allows entering zero after another digit', () => {
      calc.inputDigit('4');
      calc.inputDigit('0');
      expect(calc.displayValue).toBe('40');
    });

    it('replaces display when waiting for second operand', () => {
      calc.inputDigit('7');
      calc.handleOperator('+');
      calc.inputDigit('3');
      expect(calc.displayValue).toBe('3');
      expect(calc.waitingForSecondOperand).toBe(false);
    });
  });

  // ── inputDecimal ──────────────────────────────────────────────────

  describe('inputDecimal()', () => {
    it('appends a decimal point to the display', () => {
      calc.inputDecimal();
      expect(calc.displayValue).toBe('0.');
    });

    it('does not add a second decimal point', () => {
      calc.inputDecimal();
      calc.inputDecimal();
      expect(calc.displayValue).toBe('0.');
    });

    it('starts a fresh "0." when waiting for second operand', () => {
      calc.inputDigit('5');
      calc.handleOperator('+');
      calc.inputDecimal();
      expect(calc.displayValue).toBe('0.');
      expect(calc.waitingForSecondOperand).toBe(false);
    });

    it('allows building a decimal number', () => {
      calc.inputDigit('3');
      calc.inputDecimal();
      calc.inputDigit('1');
      calc.inputDigit('4');
      expect(calc.displayValue).toBe('3.14');
    });
  });

  // ── toggleSign ────────────────────────────────────────────────────

  describe('toggleSign()', () => {
    it('does nothing when display is "0"', () => {
      calc.toggleSign();
      expect(calc.displayValue).toBe('0');
    });

    it('negates a positive number', () => {
      calc.inputDigit('9');
      calc.toggleSign();
      expect(calc.displayValue).toBe('-9');
    });

    it('makes a negative number positive again', () => {
      calc.inputDigit('4');
      calc.toggleSign();
      calc.toggleSign();
      expect(calc.displayValue).toBe('4');
    });

    it('works with decimal numbers', () => {
      calc.inputDigit('2');
      calc.inputDecimal();
      calc.inputDigit('5');
      calc.toggleSign();
      expect(calc.displayValue).toBe('-2.5');
    });
  });

  // ── inputPercent ──────────────────────────────────────────────────

  describe('inputPercent()', () => {
    it('divides the display value by 100', () => {
      calc.inputDigit('5');
      calc.inputDigit('0');
      calc.inputPercent();
      expect(calc.displayValue).toBe('0.5');
    });

    it('handles zero', () => {
      calc.inputPercent();
      expect(calc.displayValue).toBe('0');
    });

    it('handles decimal inputs', () => {
      calc.inputDigit('1');
      calc.inputDecimal();
      calc.inputDigit('5');
      calc.inputPercent();
      expect(calc.displayValue).toBe('0.015');
    });
  });

  // ── handleOperator ────────────────────────────────────────────────

  describe('handleOperator()', () => {
    it('stores the first operand and sets the operator', () => {
      calc.inputDigit('8');
      calc.handleOperator('+');
      expect(calc.firstOperand).toBe(8);
      expect(calc.operator).toBe('+');
      expect(calc.waitingForSecondOperand).toBe(true);
    });

    it('allows changing the operator before entering second operand', () => {
      calc.inputDigit('6');
      calc.handleOperator('+');
      calc.handleOperator('-');
      expect(calc.operator).toBe('-');
      expect(calc.firstOperand).toBe(6);
    });

    it('chains operations: 3 + 4 + → display 7', () => {
      calc.inputDigit('3');
      calc.handleOperator('+');
      calc.inputDigit('4');
      calc.handleOperator('+');
      expect(calc.displayValue).toBe('7');
      expect(calc.firstOperand).toBe(7);
    });

    it('chains multiplication then addition', () => {
      calc.inputDigit('2');
      calc.handleOperator('*');
      calc.inputDigit('5');
      calc.handleOperator('+');
      expect(calc.displayValue).toBe('10');
    });
  });

  // ── evaluate ──────────────────────────────────────────────────────

  describe('evaluate()', () => {
    it('performs addition', () => {
      calc.inputDigit('2');
      calc.handleOperator('+');
      calc.inputDigit('3');
      calc.evaluate();
      expect(calc.displayValue).toBe('5');
    });

    it('performs subtraction', () => {
      calc.inputDigit('9');
      calc.handleOperator('-');
      calc.inputDigit('4');
      calc.evaluate();
      expect(calc.displayValue).toBe('5');
    });

    it('performs multiplication', () => {
      calc.inputDigit('6');
      calc.handleOperator('*');
      calc.inputDigit('7');
      calc.evaluate();
      expect(calc.displayValue).toBe('42');
    });

    it('performs division', () => {
      calc.inputDigit('8');
      calc.handleOperator('/');
      calc.inputDigit('2');
      calc.evaluate();
      expect(calc.displayValue).toBe('4');
    });

    it('shows Error for division by zero', () => {
      calc.inputDigit('5');
      calc.handleOperator('/');
      calc.evaluate(); // second operand is still 0 from display
      // Since waitingForSecondOperand is true, evaluate returns early
      // Let's enter 0 explicitly
      calc.reset();
      calc.inputDigit('5');
      calc.handleOperator('/');
      calc.inputDigit('0');
      calc.evaluate();
      expect(calc.displayValue).toBe('Error');
    });

    it('does nothing if no operator is set', () => {
      calc.inputDigit('5');
      calc.evaluate();
      expect(calc.displayValue).toBe('5');
    });

    it('does nothing if still waiting for second operand', () => {
      calc.inputDigit('5');
      calc.handleOperator('+');
      calc.evaluate();
      expect(calc.displayValue).toBe('5');
    });

    it('resets operator state after evaluation', () => {
      calc.inputDigit('2');
      calc.handleOperator('+');
      calc.inputDigit('3');
      calc.evaluate();
      expect(calc.operator).toBeNull();
      expect(calc.firstOperand).toBeNull();
      expect(calc.waitingForSecondOperand).toBe(false);
    });

    it('handles chained operations ending with equals', () => {
      // 1 + 2 + 3 =
      calc.inputDigit('1');
      calc.handleOperator('+');
      calc.inputDigit('2');
      calc.handleOperator('+');
      calc.inputDigit('3');
      calc.evaluate();
      expect(calc.displayValue).toBe('6');
    });

    it('handles decimal arithmetic correctly', () => {
      // 0.1 + 0.2 = 0.3 (not 0.30000000000000004)
      calc.inputDigit('0');
      calc.inputDecimal();
      calc.inputDigit('1');
      calc.handleOperator('+');
      calc.inputDigit('0');
      calc.inputDecimal();
      calc.inputDigit('2');
      calc.evaluate();
      expect(calc.displayValue).toBe('0.3');
    });
  });

  // ── static calculate ──────────────────────────────────────────────

  describe('Calculator.calculate()', () => {
    it('adds two numbers', () => {
      expect(Calculator.calculate(1, 2, '+')).toBe(3);
    });

    it('subtracts two numbers', () => {
      expect(Calculator.calculate(10, 3, '-')).toBe(7);
    });

    it('multiplies two numbers', () => {
      expect(Calculator.calculate(4, 5, '*')).toBe(20);
    });

    it('divides two numbers', () => {
      expect(Calculator.calculate(20, 4, '/')).toBe(5);
    });

    it('returns Infinity for division by zero', () => {
      expect(Calculator.calculate(5, 0, '/')).toBe(Infinity);
    });

    it('returns second operand for unknown operator', () => {
      expect(Calculator.calculate(5, 3, '^')).toBe(3);
    });

    it('handles negative numbers', () => {
      expect(Calculator.calculate(-3, -7, '+')).toBe(-10);
      expect(Calculator.calculate(-3, 7, '*')).toBe(-21);
    });

    it('handles zero operands', () => {
      expect(Calculator.calculate(0, 0, '+')).toBe(0);
      expect(Calculator.calculate(0, 5, '*')).toBe(0);
    });
  });

  // ── static formatResult ───────────────────────────────────────────

  describe('Calculator.formatResult()', () => {
    it('formats integers cleanly', () => {
      expect(Calculator.formatResult(42)).toBe('42');
    });

    it('formats decimals without trailing zeros', () => {
      expect(Calculator.formatResult(3.1)).toBe('3.1');
    });

    it('caps precision at 10 decimal places', () => {
      expect(Calculator.formatResult(1 / 3)).toBe('0.3333333333');
    });

    it('returns "Error" for Infinity', () => {
      expect(Calculator.formatResult(Infinity)).toBe('Error');
    });

    it('returns "Error" for -Infinity', () => {
      expect(Calculator.formatResult(-Infinity)).toBe('Error');
    });

    it('returns "Error" for NaN', () => {
      expect(Calculator.formatResult(NaN)).toBe('Error');
    });

    it('handles very small decimals', () => {
      expect(Calculator.formatResult(0.0000000001)).toBe('1e-10');
    });

    it('handles negative numbers', () => {
      expect(Calculator.formatResult(-5.5)).toBe('-5.5');
    });
  });

  // ── complex / end-to-end sequences ────────────────────────────────

  describe('complex sequences', () => {
    it('full workflow: 12 + 5 × 3 chain', () => {
      // 12 + 5 = 17, then × 3 = 51
      calc.inputDigit('1');
      calc.inputDigit('2');
      calc.handleOperator('+');
      calc.inputDigit('5');
      calc.handleOperator('*'); // triggers 12+5=17
      calc.inputDigit('3');
      calc.evaluate();          // 17*3=51
      expect(calc.displayValue).toBe('51');
    });

    it('can start a new calculation after equals', () => {
      calc.inputDigit('2');
      calc.handleOperator('+');
      calc.inputDigit('3');
      calc.evaluate();
      calc.inputDigit('9');
      expect(calc.displayValue).toBe('9');
    });

    it('percentage then operation', () => {
      // 200 → % → 2, then × 50 = 100
      calc.inputDigit('2');
      calc.inputDigit('0');
      calc.inputDigit('0');
      calc.inputPercent();
      expect(calc.displayValue).toBe('2');
      calc.handleOperator('*');
      calc.inputDigit('5');
      calc.inputDigit('0');
      calc.evaluate();
      expect(calc.displayValue).toBe('100');
    });

    it('toggle sign mid-calculation', () => {
      // 10 + (-3) = 7
      calc.inputDigit('1');
      calc.inputDigit('0');
      calc.handleOperator('+');
      calc.inputDigit('3');
      calc.toggleSign();
      calc.evaluate();
      expect(calc.displayValue).toBe('7');
    });

    it('decimal after equals starts fresh "0."', () => {
      calc.inputDigit('5');
      calc.handleOperator('+');
      calc.inputDigit('3');
      calc.evaluate();
      calc.inputDecimal();
      expect(calc.displayValue).toBe('0.');
    });

    it('multiple resets keep calculator functional', () => {
      calc.inputDigit('5');
      calc.reset();
      calc.reset();
      calc.inputDigit('3');
      calc.handleOperator('+');
      calc.inputDigit('1');
      calc.evaluate();
      expect(calc.displayValue).toBe('4');
    });

    it('handles large numbers', () => {
      calc.inputDigit('9');
      calc.inputDigit('9');
      calc.inputDigit('9');
      calc.inputDigit('9');
      calc.inputDigit('9');
      calc.inputDigit('9');
      calc.handleOperator('*');
      calc.inputDigit('9');
      calc.inputDigit('9');
      calc.inputDigit('9');
      calc.inputDigit('9');
      calc.inputDigit('9');
      calc.inputDigit('9');
      calc.evaluate();
      expect(calc.displayValue).toBe('999998000001');
    });
  });

  // ── Error state recovery ──────────────────────────────────────────

  describe('Error state recovery', () => {
    beforeEach(() => {
      // Put calculator into Error state via division by zero
      calc.inputDigit('5');
      calc.handleOperator('/');
      calc.inputDigit('0');
      calc.evaluate();
      expect(calc.displayValue).toBe('Error');
    });

    it('isError returns true after division by zero', () => {
      expect(calc.isError).toBe(true);
    });

    it('inputDigit replaces Error with the new digit', () => {
      calc.inputDigit('7');
      expect(calc.displayValue).toBe('7');
      expect(calc.isError).toBe(false);
    });

    it('inputDecimal replaces Error with "0."', () => {
      calc.inputDecimal();
      expect(calc.displayValue).toBe('0.');
    });

    it('toggleSign is a no-op during Error', () => {
      calc.toggleSign();
      expect(calc.displayValue).toBe('Error');
    });

    it('inputPercent is a no-op during Error', () => {
      calc.inputPercent();
      expect(calc.displayValue).toBe('Error');
    });

    it('reset clears Error state', () => {
      calc.reset();
      expect(calc.displayValue).toBe('0');
      expect(calc.isError).toBe(false);
    });

    it('can perform a full calculation after recovering from Error', () => {
      calc.inputDigit('3');
      calc.handleOperator('+');
      calc.inputDigit('4');
      calc.evaluate();
      expect(calc.displayValue).toBe('7');
    });
  });

  // ── justEvaluated (auto-reset after =) ────────────────────────────

  describe('justEvaluated (auto-reset after =)', () => {
    beforeEach(() => {
      calc.inputDigit('2');
      calc.handleOperator('+');
      calc.inputDigit('3');
      calc.evaluate();
      expect(calc.displayValue).toBe('5');
      expect(calc.justEvaluated).toBe(true);
    });

    it('typing a digit after = starts a fresh number', () => {
      calc.inputDigit('9');
      expect(calc.displayValue).toBe('9');
    });

    it('typing decimal after = starts fresh "0."', () => {
      calc.inputDecimal();
      expect(calc.displayValue).toBe('0.');
    });

    it('toggleSign after = works on the result', () => {
      calc.toggleSign();
      expect(calc.displayValue).toBe('-5');
      expect(calc.justEvaluated).toBe(false);
    });

    it('inputPercent after = works on the result', () => {
      calc.inputPercent();
      expect(calc.displayValue).toBe('0.05');
      expect(calc.justEvaluated).toBe(false);
    });

    it('pressing operator after = uses result as first operand', () => {
      calc.handleOperator('*');
      calc.inputDigit('2');
      calc.evaluate();
      expect(calc.displayValue).toBe('10');
    });
  });
});
