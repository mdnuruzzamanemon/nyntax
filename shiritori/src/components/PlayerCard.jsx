import React from 'react';
import { Users, Trophy } from 'lucide-react';

export const PlayerCard = ({ playerNumber, score, isActive }) => {
  return (
    <div className={`bg-gray-50 rounded-xl p-6 text-center transition-all duration-300 ${
      isActive ? 'border-4 border-blue-400 bg-blue-50 transform scale-105' : 'border-4 border-transparent'
    }`}>
      <div className="flex items-center justify-center mb-2">
        <Users className="mr-2" size={24} />
        <span className="text-xl font-bold">Player {playerNumber}</span>
      </div>
      <div className="text-4xl font-bold text-blue-500 flex items-center justify-center">
        <Trophy className="mr-2" size={32} />
        {score}
      </div>
    </div>
  );
};