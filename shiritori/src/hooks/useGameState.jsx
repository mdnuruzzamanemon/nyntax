import { useState } from 'react';

export const useGameState = () => {
  const [currentPlayer, setCurrentPlayer] = useState(1);
  const [scores, setScores] = useState({ 1: 0, 2: 0 });
  const [wordHistory, setWordHistory] = useState([]);
  const [lastWord, setLastWord] = useState('');
  const [timeLeft, setTimeLeft] = useState(30);
  const [isGameActive, setIsGameActive] = useState(true);
  const [message, setMessage] = useState({ text: '', type: '' });

  const switchPlayer = () => {
    setCurrentPlayer(prev => prev === 1 ? 2 : 1);
    setTimeLeft(30);
  };

  const addScore = (player, points) => {
    setScores(prev => ({
      ...prev,
      [player]: prev[player] + points
    }));
  };

  const addWord = (word) => {
    setWordHistory(prev => [...prev, { word, player: currentPlayer }]);
    setLastWord(word);
  };

  const resetGame = () => {
    setCurrentPlayer(1);
    setScores({ 1: 0, 2: 0 });
    setWordHistory([]);
    setLastWord('');
    setTimeLeft(30);
    setIsGameActive(true);
    setMessage({ text: '', type: '' });
  };

  const showMessage = (text, type) => {
    setMessage({ text, type });
    setTimeout(() => setMessage({ text: '', type: '' }), 3000);
  };

  return {
    currentPlayer,
    scores,
    wordHistory,
    lastWord,
    timeLeft,
    isGameActive,
    message,
    setTimeLeft,
    switchPlayer,
    addScore,
    addWord,
    resetGame,
    showMessage
  };
};