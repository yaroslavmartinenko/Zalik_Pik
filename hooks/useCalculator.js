import { useState } from 'react';

const formatNumber = (num) => {
  if (!isFinite(num)) return 'Error';
  const result = parseFloat(num.toFixed(10));
  return String(result);
};

export default function useCalculator() {
  const [display, setDisplay] = useState('0');
  const [expression, setExpression] = useState('');
  const [prevValue, setPrevValue] = useState(null);
  const [operator, setOperator] = useState(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);

  const inputDigit = (digit) => {
    if (waitingForOperand) {
      setDisplay(String(digit));
      setWaitingForOperand(false);
    } else {
      setDisplay(display === '0' ? String(digit) : display + digit);
    }
  };

  const inputDecimal = () => {
    if (waitingForOperand) {
      setDisplay('0.');
      setWaitingForOperand(false);
      return;
    }
    if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  const calculate = (a, b, op) => {
    switch (op) {
      case '+': return a + b;
      case '-': return a - b;
      case '×': return a * b;
      case '÷': return a / b;
      default:  return b;
    }
  };

  const handleOperator = (nextOp) => {
    const current = parseFloat(display);
    if (prevValue !== null && !waitingForOperand) {
      const result = calculate(prevValue, current, operator);
      const formatted = formatNumber(result);
      setDisplay(formatted);
      setPrevValue(result);
      setExpression(`${formatted} ${nextOp}`);
    } else {
      setPrevValue(current);
      setExpression(`${display} ${nextOp}`);
    }
    setOperator(nextOp);
    setWaitingForOperand(true);
  };

  const handleEquals = () => {
    if (operator === null || prevValue === null) return;
    const current = parseFloat(display);
    const result = calculate(prevValue, current, operator);
    const formatted = formatNumber(result);
    setExpression(`${prevValue} ${operator} ${display} =`);
    setDisplay(formatted);
    setPrevValue(null);
    setOperator(null);
    setWaitingForOperand(false);
  };

  const handleFunction = (func) => {
    const current = parseFloat(display);
    switch (func) {
      case '+/-': setDisplay(formatNumber(-current)); break;
      case '%':   setDisplay(formatNumber(current / 100)); break;
      case '1/x': setDisplay(formatNumber(1 / current)); break;
      case 'x²':  setDisplay(formatNumber(current * current)); break;
      case '√x':  setDisplay(formatNumber(Math.sqrt(current))); break;
    }
  };

  const handlePress = (label) => {
    if ('0123456789'.includes(label)) { inputDigit(label); return; }
    if (label === '.')                { inputDecimal(); return; }
    if (['+', '-', '×', '÷'].includes(label)) { handleOperator(label); return; }
    if (label === '=')               { handleEquals(); return; }
    handleFunction(label);
  };

  return { display, expression, handlePress };
}
