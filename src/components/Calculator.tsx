import { useState, useEffect, useCallback } from 'react';
import {
  calculate,
  calculatePercentage,
  toggleSign,
  formatDisplay,
  type Operation,
} from '../utils/calculator';
import './Calculator.css';

export default function Calculator() {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operation, setOperation] = useState<Operation>(null);
  const [waitingForNewValue, setWaitingForNewValue] = useState(false);

  const handleNumber = useCallback((num: string) => {
    setDisplay((prevDisplay) => {
      if (waitingForNewValue) {
        setWaitingForNewValue(false);
        return num;
      }
      return prevDisplay === '0' ? num : prevDisplay + num;
    });
  }, [waitingForNewValue]);

  const handleDecimal = useCallback(() => {
    setDisplay((prevDisplay) => {
      if (waitingForNewValue) {
        setWaitingForNewValue(false);
        return '0.';
      }
      if (!prevDisplay.includes('.')) {
        return prevDisplay + '.';
      }
      return prevDisplay;
    });
  }, [waitingForNewValue]);

  const handleOperation = useCallback((op: Operation) => {
    const currentValue = parseFloat(display);
    
    if (previousValue === null) {
      // First operation - just store the current value
      setPreviousValue(currentValue);
      setOperation(op);
      setWaitingForNewValue(true);
    } else if (operation && !waitingForNewValue) {
      // Chain operations - calculate previous result first
      try {
        const result = calculate(previousValue, currentValue, operation);
        setDisplay(formatDisplay(result));
        setPreviousValue(result);
        setOperation(op);
        setWaitingForNewValue(true);
      } catch (error) {
        setDisplay('Error');
        setPreviousValue(null);
        setOperation(null);
        setWaitingForNewValue(true);
      }
    } else {
      // Just update the operation
      setOperation(op);
      setWaitingForNewValue(true);
    }
  }, [display, previousValue, operation, waitingForNewValue]);

  const handleEquals = useCallback(() => {
    setDisplay((prevDisplay) => {
      if (previousValue === null || operation === null) {
        return prevDisplay;
      }

      const currentValue = parseFloat(prevDisplay);
      
      try {
        const result = calculate(previousValue, currentValue, operation);
        setPreviousValue(null);
        setOperation(null);
        setWaitingForNewValue(true);
        return formatDisplay(result);
      } catch (error) {
        setPreviousValue(null);
        setOperation(null);
        setWaitingForNewValue(true);
        return 'Error';
      }
    });
  }, [previousValue, operation]);

  const handleClear = useCallback(() => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setWaitingForNewValue(false);
  }, []);


  const handlePercentage = useCallback(() => {
    setDisplay((prevDisplay) => {
      const currentValue = parseFloat(prevDisplay);
      const result = calculatePercentage(currentValue);
      setWaitingForNewValue(true);
      return formatDisplay(result);
    });
  }, []);

  const handleToggleSign = useCallback(() => {
    setDisplay((prevDisplay) => {
      const currentValue = parseFloat(prevDisplay);
      const result = toggleSign(currentValue);
      return formatDisplay(result);
    });
  }, []);

  const handleBackspace = useCallback(() => {
    if (waitingForNewValue) {
      return;
    }
    
    setDisplay((prevDisplay) => {
      if (prevDisplay.length === 1) {
        return '0';
      }
      return prevDisplay.slice(0, -1);
    });
  }, [waitingForNewValue]);

  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      const key = event.key;

      // Numbers
      if (key >= '0' && key <= '9') {
        handleNumber(key);
        return;
      }

      // Decimal point
      if (key === '.' || key === ',') {
        handleDecimal();
        return;
      }

      // Operations
      if (key === '+') {
        handleOperation('+');
        return;
      }
      if (key === '-') {
        handleOperation('-');
        return;
      }
      if (key === '*') {
        handleOperation('×');
        return;
      }
      if (key === '/') {
        event.preventDefault();
        handleOperation('÷');
        return;
      }

      // Equals
      if (key === '=' || key === 'Enter') {
        event.preventDefault();
        handleEquals();
        return;
      }

      // Clear
      if (key === 'Escape' || key === 'c' || key === 'C') {
        handleClear();
        return;
      }

      // Backspace
      if (key === 'Backspace') {
        handleBackspace();
        return;
      }

      // Percentage
      if (key === '%') {
        handlePercentage();
        return;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => {
      window.removeEventListener('keydown', handleKeyPress);
    };
  }, [handleNumber, handleDecimal, handleOperation, handleEquals, handleClear, handleBackspace, handlePercentage]);

  return (
    <div className="calculator">
      <div className="calculator-display">
        <div className="display-text">{display}</div>
      </div>
      
      <div className="calculator-buttons">
        {/* Row 1 */}
        <button className="button function" onClick={handleClear}>
          C
        </button>
        <button className="button function" onClick={handleToggleSign}>
          ±
        </button>
        <button className="button function" onClick={handlePercentage}>
          %
        </button>
        <button
          className="button operator"
          onClick={() => handleOperation('÷')}
        >
          ÷
        </button>

        {/* Row 2 */}
        <button className="button number" onClick={() => handleNumber('7')}>
          7
        </button>
        <button className="button number" onClick={() => handleNumber('8')}>
          8
        </button>
        <button className="button number" onClick={() => handleNumber('9')}>
          9
        </button>
        <button
          className="button operator"
          onClick={() => handleOperation('×')}
        >
          ×
        </button>

        {/* Row 3 */}
        <button className="button number" onClick={() => handleNumber('4')}>
          4
        </button>
        <button className="button number" onClick={() => handleNumber('5')}>
          5
        </button>
        <button className="button number" onClick={() => handleNumber('6')}>
          6
        </button>
        <button
          className="button operator"
          onClick={() => handleOperation('-')}
        >
          −
        </button>

        {/* Row 4 */}
        <button className="button number" onClick={() => handleNumber('1')}>
          1
        </button>
        <button className="button number" onClick={() => handleNumber('2')}>
          2
        </button>
        <button className="button number" onClick={() => handleNumber('3')}>
          3
        </button>
        <button
          className="button operator"
          onClick={() => handleOperation('+')}
        >
          +
        </button>

        {/* Row 5 */}
        <button
          className="button number zero"
          onClick={() => handleNumber('0')}
        >
          0
        </button>
        <button className="button number" onClick={handleDecimal}>
          .
        </button>
        <button className="button operator" onClick={handleEquals}>
          =
        </button>
      </div>
    </div>
  );
}
