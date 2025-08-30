import React from 'react';

export const GameMessage = ({ message }) => {
  if (!message.text) return null;

  return (
    <div className={`game-message ${message.type === 'success' ? 'success' : 'error'}`}>
      {message.text}
    </div>
  );
};