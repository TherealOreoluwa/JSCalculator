/**
 * @jest-environment jsdom
 */

const fs = require('fs');
const path = require('path');

const initApp = require('../src/app');

describe('App – DOM integration', () => {
  let display;

  function clickByValue(action, value) {
    document
      .querySelector(`button[data-action="${action}"][data-value="${value}"]`)
      .click();
  }

  function clickAction(action) {
    document.querySelector(`button[data-action="${action}"]`).click();
  }

  beforeEach(() => {
    const html = fs.readFileSync(
      path.resolve(__dirname, '..', 'index.html'),
      'utf8',
    );
    const bodyMatch = html.match(/<body[^>]*>([\s\S]*)<\/body>/i);
    document.body.innerHTML = bodyMatch ? bodyMatch[1] : html;

    // Remove the inline script tags so they don't interfere
    document.querySelectorAll('script').forEach((s) => s.remove());

    initApp();
    display = document.getElementById('display');
  });

  it('renders the calculator with display showing 0', () => {
    expect(display.textContent).toBe('0');
  });

  it('updates display when digit buttons are clicked', () => {
    clickByValue('digit', '4');
    clickByValue('digit', '2');
    expect(display.textContent).toBe('42');
  });

  it('performs addition via button clicks: 3 + 5 = 8', () => {
    clickByValue('digit', '3');
    clickByValue('operator', '+');
    clickByValue('digit', '5');
    clickAction('equals');
    expect(display.textContent).toBe('8');
  });

  it('performs subtraction: 9 - 4 = 5', () => {
    clickByValue('digit', '9');
    clickByValue('operator', '-');
    clickByValue('digit', '4');
    clickAction('equals');
    expect(display.textContent).toBe('5');
  });

  it('performs multiplication: 6 × 7 = 42', () => {
    clickByValue('digit', '6');
    clickByValue('operator', '*');
    clickByValue('digit', '7');
    clickAction('equals');
    expect(display.textContent).toBe('42');
  });

  it('performs division: 8 ÷ 2 = 4', () => {
    clickByValue('digit', '8');
    clickByValue('operator', '/');
    clickByValue('digit', '2');
    clickAction('equals');
    expect(display.textContent).toBe('4');
  });

  it('handles decimal input', () => {
    clickByValue('digit', '3');
    clickAction('decimal');
    clickByValue('digit', '5');
    expect(display.textContent).toBe('3.5');
  });

  it('clears the calculator with AC', () => {
    clickByValue('digit', '9');
    clickByValue('digit', '9');
    clickAction('clear');
    expect(display.textContent).toBe('0');
  });

  it('toggles sign with +/−', () => {
    clickByValue('digit', '7');
    clickAction('sign');
    expect(display.textContent).toBe('-7');
  });

  it('applies percentage', () => {
    clickByValue('digit', '5');
    clickByValue('digit', '0');
    clickAction('percent');
    expect(display.textContent).toBe('0.5');
  });

  it('handles division by zero', () => {
    clickByValue('digit', '5');
    clickByValue('operator', '/');
    clickByValue('digit', '0');
    clickAction('equals');
    expect(display.textContent).toBe('Error');
  });

  it('chains operations: 2 + 3 + 4 = 9', () => {
    clickByValue('digit', '2');
    clickByValue('operator', '+');
    clickByValue('digit', '3');
    clickByValue('operator', '+');
    clickByValue('digit', '4');
    clickAction('equals');
    expect(display.textContent).toBe('9');
  });

  it('clicking inside buttons container but not on a button does nothing', () => {
    document.querySelector('.buttons').click();
    expect(display.textContent).toBe('0');
  });

  it('handles early return when display element is missing', () => {
    document.body.innerHTML = '';
    // Should not throw
    expect(() => initApp()).not.toThrow();
  });
});
