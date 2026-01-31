import React from 'react';

interface CounterProps {
  value: number;
  onChange: (val: number) => void;
  min?: number;
  max?: number;
  label?: string;
}

export const Counter: React.FC<CounterProps> = ({ value, onChange, min = 0, max = 100, label }) => {
  return (
    <div className="flex items-center space-x-3">
      <button 
        className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded-full hover:bg-gray-50 bg-white text-ecto-dark font-medium shadow-sm transition-colors"
        onClick={() => onChange(Math.max(min, value - 1))}
      >
        -
      </button>
      <span className="w-12 text-center font-bold text-lg text-ecto-dark select-none">
        {value}
      </span>
      <button 
        className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded-full hover:bg-gray-50 bg-white text-ecto-dark font-medium shadow-sm transition-colors"
        onClick={() => onChange(Math.min(max, value + 1))}
      >
        +
      </button>
    </div>
  );
};