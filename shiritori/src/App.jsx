import React, { useState, useEffect } from 'react';
import { Timer, Users, Trophy, RotateCcw } from 'lucide-react';
import { useGameState } from './hooks/useGameState.jsx';
import { WordValidator } from './utils/WordValidator.jsx';
import { ScoringSystem } from './utils/ScoringSystem.jsx';
import { PlayerCard } from './components/PlayerCard.jsx';
import { GameTimer } from './components/GameTimer.jsx';
import { GameInput } from './components/GameInput.jsx';
import { WordHistory } from './components/WordHistory.jsx';
import { GameMessage } from './components/GameMessage.jsx';

const ShiritoriGame = () => {
  const gameState = useGameState();
  const [isValidating, setIsValidating] = useState(false);

  // Timer effect
  useEffect(() => {
    if (!gameState.isGameActive) return;

    const timer = setInterval(() => {
      gameState.setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          handleTimeOut();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [gameState.currentPlayer, gameState.isGameActive]);

  const handleTimeOut = () => {
    gameState.addScore(gameState.currentPlayer, -1);
    gameState.showMessage(`Time's up! Player ${gameState.currentPlayer} loses 1 point.`, 'error');
    setTimeout(() => {
      gameState.switchPlayer();
    }, 2000);
  };

  const handleWordSubmit = async (word) => {
    if (isValidating) return;
    
    setIsValidating(true);
    
    try {
      const validation = await WordValidator.validateWord(word, gameState);
      
      if (validation.isValid) {
        const score = ScoringSystem.calculateScore(word, gameState.timeLeft);
        gameState.addScore(gameState.currentPlayer, score);
        gameState.addWord(word);
        gameState.showMessage(`Great word! +${score} points`, 'success');
        setTimeout(() => {
          gameState.switchPlayer();
        }, 1500);
      } else {
        gameState.addScore(gameState.currentPlayer, -1);
        gameState.showMessage(validation.error + ' (-1 point)', 'error');
      }
    } catch (error) {
      gameState.showMessage('An error occurred. Please try again.', 'error');
      console.log(error)
    }
    
    setIsValidating(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-purple-500 to-purple-600 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-4xl w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-gray-800 mb-2">🎯 Shiritori Game</h1>
          <p className="text-gray-600">Two players, one screen, endless fun!</p>
        </div>

        {/* Players Section */}
        <div className="flex justify-between mb-8">
          <PlayerCard 
            playerNumber={1} 
            score={gameState.scores[1]} 
            isActive={gameState.currentPlayer === 1} 
          />
          <PlayerCard 
            playerNumber={2} 
            score={gameState.scores[2]} 
            isActive={gameState.currentPlayer === 2} 
          />
        </div>

        {/* Game Area */}
        <div className="bg-gray-50 rounded-2xl p-8 mb-6">
          {/* Current Turn */}
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-gray-700 mb-4">
              Player {gameState.currentPlayer}'s Turn
            </h2>
            <GameTimer timeLeft={gameState.timeLeft} isActive={gameState.isGameActive} />
          </div>

          {/* Last Word Display */}
          {gameState.lastWord && (
            <div className="bg-gray-200 rounded-xl p-4 mb-6 text-center">
              <div className="text-sm text-gray-600 mb-1">Previous Word:</div>
              <div className="text-3xl font-bold text-gray-800">{gameState.lastWord}</div>
              <div className="text-sm text-gray-600 mt-1">
                Next word must start with "{gameState.lastWord.slice(-1).toUpperCase()}"
              </div>
            </div>
          )}

          {/* Input Section */}
          <GameInput 
            onSubmit={handleWordSubmit}
            disabled={!gameState.isGameActive || isValidating}
            isValidating={isValidating}
          />

          {/* Message Display */}
          <GameMessage message={gameState.message} />

          {/* Word History */}
          <WordHistory history={gameState.wordHistory} />
        </div>

        {/* Game Controls */}
        <div className="text-center">
          <button
            onClick={gameState.resetGame}
            className="bg-red-500 text-white px-6 py-3 rounded-lg hover:bg-red-600 transition-colors duration-200 flex items-center mx-auto"
          >
            <RotateCcw className="mr-2" size={20} />
            Reset Game
          </button>
        </div>

        
      </div>
    </div>
  );
};

export default ShiritoriGame;