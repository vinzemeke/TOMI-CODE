export type Operation = '+' | '-' | '×' | '÷' | '%' | '√' | null;

export interface CalculatorState {
  display: string;
  previousValue: number | null;
  operation: Operation;
  waitingForNewValue: boolean;
}

export function calculate(
  previousValue: number,
  currentValue: number,
  operation: Operation
): number {
  switch (operation) {
    case '+':
      return previousValue + currentValue;
    case '-':
      return previousValue - currentValue;
    case '×':
      return previousValue * currentValue;
    case '÷':
      if (currentValue === 0) {
        throw new Error('Cannot divide by zero');
      }
      return previousValue / currentValue;
    case '%':
      return previousValue % currentValue;
    default:
      return currentValue;
  }
}

export function calculateSquareRoot(value: number): number {
  if (value < 0) {
    throw new Error('Cannot calculate square root of negative number');
  }
  return Math.sqrt(value);
}

export function calculatePercentage(value: number): number {
  return value / 100;
}

export function toggleSign(value: number): number {
  return -value;
}

export function formatDisplay(value: number | string): string {
  if (typeof value === 'string') {
    return value;
  }
  
  // Handle very large or very small numbers
  if (Math.abs(value) > 999999999) {
    return value.toExponential(6);
  }
  
  // Format to remove unnecessary trailing zeros
  const str = value.toString();
  if (str.includes('.')) {
    return str.replace(/\.?0+$/, '');
  }
  
  return str;
}
