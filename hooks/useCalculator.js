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
  const [isError, setIsError] = useState(false);
  const [history, setHistory] = useState([]);

  const addToHistory = (expr, result) => {
    setHistory((prev) => [{ expression: expr, result }, ...prev].slice(0, 30));
  };

  const inputDigit = (digit) => {
    if (isError) return;
    if (waitingForOperand) {
      setDisplay(String(digit));
      setWaitingForOperand(false);
    } else {
      setDisplay(display === '0' ? String(digit) : display + digit);
    }
  };

  const inputDecimal = () => {
    if (isError) return;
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
      case '÷':
        if (b === 0) throw new Error('division by zero');
        return a / b;
      default: return b;
    }
  };

  const handleOperator = (nextOp) => {
    if (isError) return;
    const current = parseFloat(display);
    if (prevValue !== null && !waitingForOperand) {
      try {
        const result = calculate(prevValue, current, operator);
        const formatted = formatNumber(result);
        setDisplay(formatted);
        setPrevValue(result);
        setExpression(`${formatted} ${nextOp}`);
      } catch {
        setDisplay('Cannot divide by zero');
        setExpression('');
        setPrevValue(null);
        setOperator(null);
        setWaitingForOperand(false);
        setIsError(true);
        return;
      }
    } else {
      setPrevValue(current);
      setExpression(`${display} ${nextOp}`);
    }
    setOperator(nextOp);
    setWaitingForOperand(true);
  };

  const handleEquals = () => {
    if (isError || operator === null || prevValue === null) return;
    const current = parseFloat(display);
    const expr = `${prevValue} ${operator} ${display}`;
    try {
      const result = calculate(prevValue, current, operator);
      const formatted = formatNumber(result);
      setExpression(`${expr} =`);
      setDisplay(formatted);
      addToHistory(`${expr} =`, formatted);
    } catch {
      setExpression(`${expr} =`);
      setDisplay('Cannot divide by zero');
      addToHistory(`${expr} =`, 'Error');
      setIsError(true);
    }
    setPrevValue(null);
    setOperator(null);
    setWaitingForOperand(false);
  };

  const handleClear = () => {
    setDisplay('0');
    setExpression('');
    setPrevValue(null);
    setOperator(null);
    setWaitingForOperand(false);
    setIsError(false);
  };

  const handleClearEntry = () => {
    setDisplay('0');
    setIsError(false);
  };

  const handleBackspace = () => {
    if (isError) { handleClear(); return; }
    setDisplay(display.length > 1 ? display.slice(0, -1) : '0');
  };

  const handleFunction = (func) => {
    if (isError) return;
    const current = parseFloat(display);
    switch (func) {
      case '+/-':
        setDisplay(formatNumber(-current));
        break;
      case '%':
        setDisplay(formatNumber(current / 100));
        break;
      case '1/x':
        if (current === 0) {
          setDisplay('Cannot divide by zero');
          setIsError(true);
        } else {
          setDisplay(formatNumber(1 / current));
        }
        break;
      case 'x²':
        setDisplay(formatNumber(current * current));
        break;
      case '√x':
        if (current < 0) {
          setDisplay('Invalid input');
          setIsError(true);
        } else {
          setDisplay(formatNumber(Math.sqrt(current)));
        }
        break;
    }
  };

  const handlePress = (label) => {
    if (label === 'C')  { handleClear(); return; }
    if (label === 'CE') { handleClearEntry(); return; }
    if (label === '⌫') { handleBackspace(); return; }
    if ('0123456789'.includes(label)) { inputDigit(label); return; }
    if (label === '.')  { inputDecimal(); return; }
    if (['+', '-', '×', '÷'].includes(label)) { handleOperator(label); return; }
    if (label === '=')  { handleEquals(); return; }
    handleFunction(label);
  };

  return { display, expression, history, handlePress };
}
