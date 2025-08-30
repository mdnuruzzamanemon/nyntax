export const ScoringSystem = {
  calculateScore(word, timeRemaining) {
    let baseScore = 1;
    
    // Bonus for longer words
    if (word.length >= 7) baseScore += 2;
    else if (word.length >= 6) baseScore += 1;
    
    // Time bonus
    if (timeRemaining > 20) baseScore += 2;
    else if (timeRemaining > 10) baseScore += 1;
    
    return baseScore;
  }
};