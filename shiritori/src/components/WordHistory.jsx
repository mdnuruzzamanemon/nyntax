import React from 'react';

export const WordHistory = ({ history }) => {
  return (
    <div className="mt-6">
      <h3 className="text-xl font-bold mb-4 text-gray-700">Word History</h3>
      <div className="flex flex-wrap gap-2">
        {history.map((entry, index) => (
          <span
            key={index}
            className={`px-4 py-2 rounded-full text-white text-sm ${
              entry.player === 1 ? 'bg-blue-500' : 'bg-purple-500'
            }`}
          >
            {entry.word}
          </span>
        ))}
      </div>
    </div>
  );
};