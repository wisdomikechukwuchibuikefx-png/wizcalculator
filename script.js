const display = document.getElementById('display');
const buttons = document.querySelectorAll('.button');
let expression = '0';
let lastInputType = 'number';
let justEvaluated = false;

const updateDisplay = (value) => {
  display.textContent = value;
};

const normalizeOperator = (text) => {
  return text;
};

const replaceOperatorsForEval = (expr) => {
  return expr.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-');
};

const getCurrentNumber = () => {
  const match = expression.match(/(\d+\.?\d*)$/);
  return match ? match[0] : '';
};

const appendNumber = (number) => {
  if (justEvaluated) {
    expression = number === '.' ? '0.' : number;
    justEvaluated = false;
    lastInputType = 'number';
    updateDisplay(expression);
    return;
  }

  if (expression === '0' && number !== '.') {
    expression = number;
  } else if (number === '.' && getCurrentNumber().includes('.')) {
    return;
  } else if (lastInputType === 'operator' && number === '.') {
    expression += '0.';
  } else {
    expression += number;
  }

  lastInputType = 'number';
  updateDisplay(expression);
};

const clearCalculator = () => {
  expression = '0';
  lastInputType = 'number';
  justEvaluated = false;
  updateDisplay(expression);
};

const deleteLast = () => {
  if (expression === 'Error' || expression.length === 1) {
    expression = '0';
  } else {
    expression = expression.slice(0, -1);
  }

  if (expression === '') {
    expression = '0';
  }

  lastInputType = /[+×÷−]$/.test(expression) ? 'operator' : 'number';
  updateDisplay(expression);
};

const chooseOperator = (operator) => {
  if (expression === 'Error') {
    expression = '0';
  }

  if (lastInputType === 'operator') {
    expression = expression.slice(0, -1) + operator;
  } else {
    expression += operator;
  }

  lastInputType = 'operator';
  justEvaluated = false;
  updateDisplay(expression);
};

const evaluate = () => {
  if (lastInputType === 'operator') {
    expression = expression.slice(0, -1);
  }

  try {
    const result = Function('return ' + replaceOperatorsForEval(expression))();
    expression = Number.isFinite(result) ? result.toString() : 'Error';
  } catch {
    expression = 'Error';
  }

  updateDisplay(expression);
  lastInputType = 'number';
  justEvaluated = true;
};

const percent = () => {
  if (expression === 'Error') return;
  const number = getCurrentNumber();
  if (!number) return;

  const percentValue = (parseFloat(number) / 100).toString();
  expression = expression.slice(0, -number.length) + percentValue;
  updateDisplay(expression);
};

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const action = button.dataset.action;
    const buttonText = button.textContent;

    if (!action) {
      appendNumber(buttonText);
      return;
    }

    switch (action) {
      case 'clear':
        clearCalculator();
        break;
      case 'delete':
        deleteLast();
        break;
      case 'operator':
        chooseOperator(buttonText);
        break;
      case 'equals':
        evaluate();
        break;
      case 'percent':
        percent();
        break;
    }
  });
});
