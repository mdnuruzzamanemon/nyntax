import React from 'react';
import { Timer } from 'lucide-react';

export const GameTimer = ({ timeLeft, isActive }) => {
  const isWarning = timeLeft <= 10;
  
  return (
    <div className={`text-6xl font-bold text-center mb-4 ${isWarning ? 'text-red-500 animate-pulse' : 'text-blue-500'}`}>
      <Timer className="inline mr-2" size={48} />
      {timeLeft}
    </div>
  );
};