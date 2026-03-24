import React, { useReducer } from 'react';
import Display from './Display';
import Keypad from './Keypad';
import './Calculator.css';

interface CalcState {
  expression: string;
  result: string;
}

type CalcAction =
  | { type: 'ADD_INPUT'; payload: string }
  | { type: 'CLEAR' }
  | { type: 'DELETE' }
  | { type: 'SET_RESULT'; payload: string }
  | { type: 'SET_ERROR' };

const initialState: CalcState = {
  expression: '',
  result: '',
};

function calcReducer(state: CalcState, action: CalcAction): CalcState {
  switch (action.type) {
    case 'ADD_INPUT':
      return { ...state, expression: state.expression + action.payload };
    case 'CLEAR':
      return initialState;
    case 'DELETE':
      return { ...state, expression: state.expression.slice(0, -1) };
    case 'SET_RESULT':
      return { ...state, result: action.payload };
    case 'SET_ERROR':
      return { ...state, result: 'Error' };
    default:
      return state;
  }
}

const Calculator: React.FC = () => {
  const [state, dispatch] = useReducer(calcReducer, initialState);

  const handleKeyPress = async (key: string) => {
    if (key === 'C') {
      dispatch({ type: 'CLEAR' });
    } else if (key === 'DEL') {
      dispatch({ type: 'DELETE' });
    } else if (key === '=') {
      if (!state.expression) return;
      try {
        const math = await import('mathjs');
        const evalResult = math.evaluate(state.expression);
        dispatch({ type: 'SET_RESULT', payload: String(evalResult) });
      } catch (error) {
        dispatch({ type: 'SET_ERROR' });
      }
    } else {
      dispatch({ type: 'ADD_INPUT', payload: key });
    }
  };

  return (
    <div className="calculator-container">
      <Display expression={state.expression} result={state.result} />
      <Keypad onKeyPress={handleKeyPress} />
    </div>
  );
};

export default Calculator;
