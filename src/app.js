/**
 * App – wires the Calculator logic to the DOM.
 *
 * Each button carries a `data-action` attribute that maps to a
 * Calculator method. The display element is updated after every action.
 */
function initApp() {
  var CalcClass =
    typeof Calculator !== 'undefined'
      ? Calculator
      : typeof require === 'function'
        ? require('./calculator')
        : null;

  if (!CalcClass) return;

  var display = document.getElementById('display');
  if (!display) return;

  var calc = new CalcClass();

  function updateDisplay() {
    display.textContent = calc.displayValue;
  }

  document.querySelector('.buttons').addEventListener('click', function (e) {
    var btn = e.target.closest('button');
    if (!btn) return;

    var action = btn.dataset.action;
    var value = btn.dataset.value;

    switch (action) {
      case 'digit':
        calc.inputDigit(value);
        break;
      case 'decimal':
        calc.inputDecimal();
        break;
      case 'operator':
        calc.handleOperator(value);
        break;
      case 'equals':
        calc.evaluate();
        break;
      case 'clear':
        calc.reset();
        break;
      case 'sign':
        calc.toggleSign();
        break;
      case 'percent':
        calc.inputPercent();
        break;
      default:
        break;
    }

    updateDisplay();
  });
}

// Auto-run in browser, export for tests.
if (typeof module !== 'undefined' && module.exports) {
  module.exports = initApp;
} else {
  initApp();
}
