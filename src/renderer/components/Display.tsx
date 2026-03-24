import React from 'react';
import './Calculator.css';

interface DisplayProps {
  expression: string;
  result: string;
}

const Display: React.FC<DisplayProps> = ({ expression, result }) => {
  return (
    <div className="calc-display">
      <div className="calc-expression">{expression}</div>
      <div className="calc-result">{result || '0'}</div>
    </div>
  );
};

export default Display;
