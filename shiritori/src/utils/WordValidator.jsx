export const WordValidator = {
  async validateWord(word, gameState) {
    // Basic structure validation
    if (!this.isValidStructure(word)) {
      return { isValid: false, error: 'Word must be at least 4 letters and contain only letters' };
    }

    // Check if word already used
    if (this.isWordUsed(word, gameState.wordHistory)) {
      return { isValid: false, error: 'Word already used' };
    }

    // Check if starts with correct letter
    if (!this.startsWithCorrectLetter(word, gameState.lastWord)) {
      const expectedLetter = gameState.lastWord ? gameState.lastWord.slice(-1).toUpperCase() : 'any';
      return { isValid: false, error: `Word must start with "${expectedLetter}"` };
    }

    // Dictionary API validation
    try {
      const isValidWord = await this.checkDictionary(word);
      if (!isValidWord) {
        return { isValid: false, error: 'Word not found in dictionary' };
      }
    } catch (error) {
            console.log(error);
      return { isValid: false, error: 'Dictionary check failed. Please try again.' };

    }

    return { isValid: true };
  },

  isValidStructure(word) {
    return word && 
           typeof word === 'string' && 
           word.length >= 4 && 
           /^[a-zA-Z]+$/.test(word);
  },

  isWordUsed(word, history) {
    return history.some(entry => 
      entry.word.toLowerCase() === word.toLowerCase()
    );
  },

  startsWithCorrectLetter(word, lastWord) {
    if (!lastWord) return true;
    const lastLetter = lastWord.slice(-1).toLowerCase();
    const firstLetter = word.charAt(0).toLowerCase();
    return lastLetter === firstLetter;
  },

  async checkDictionary(word) {
    const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word.toLowerCase()}`);
    return response.ok;
  }
};