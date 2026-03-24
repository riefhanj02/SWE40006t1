import React from 'react';
import Button from './Button';
import './Calculator.css';

interface KeypadProps {
  onKeyPress: (key: string) => void;
}

const Keypad: React.FC<KeypadProps> = ({ onKeyPress }) => {
  const keys = [
    'C', '(', ')', '/',
    '7', '8', '9', '*',
    '4', '5', '6', '-',
    '1', '2', '3', '+',
    '0', '.', '=', 'DEL'
  ];

  return (
    <div className="calc-keypad">
      {keys.map((key) => {
        let className = '';
        if (['/', '*', '-', '+', '='].includes(key)) className = 'operator';
        else if (['C', 'DEL'].includes(key)) className = 'action';
        
        return (
          <Button
            key={key}
            label={key}
            onClick={onKeyPress}
            className={className}
          />
        );
      })}
    </div>
  );
};

export default Keypad;
