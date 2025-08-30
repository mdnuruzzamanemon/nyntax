import React, { useState } from 'react';

export const GameInput = ({ onSubmit, disabled, isValidating }) => {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = () => {
    if (inputValue.trim() && !disabled) {
      onSubmit(inputValue.trim());
      setInputValue('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
  };

  return (
    <div className="flex gap-4 mb-6">
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyPress={handleKeyPress}
        placeholder="Enter your word..."
        className="flex-1 p-4 text-xl border-2 border-gray-200 rounded-lg focus:border-blue-400 focus:outline-none"
        disabled={disabled}
        autoComplete="off"
      />
      <button
        onClick={handleSubmit}
        disabled={disabled || !inputValue.trim()}
        className="bg-blue-500 text-white px-8 py-4 text-xl rounded-lg hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors duration-200 flex items-center"
      >
        {isValidating ? (
          <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
        ) : (
          'Submit'
        )}
      </button>
    </div>
  );
};