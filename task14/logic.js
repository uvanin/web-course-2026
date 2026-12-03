function validateGuess(raw) {
    const value = typeof raw === 'string' ? raw.trim() : '';
    if (value === '') {
      return { valid: false, error: 'Введите число из 4 цифр.' };
    }
    if (!/^\d+$/.test(value)) {
      return { valid: false, error: 'Только цифры, без букв и символов.' };
    }
    if (value.length !== 4) {
      return { valid: false, error: 'Нужно ровно 4 цифры.' };
    }
    if (new Set(value).size !== 4) {
      return { valid: false, error: 'Цифры не должны повторяться.' };
    }
    return { valid: true, error: '' };
  }
  
  function countBullsAndCows(secret, guess) {
    let bulls = 0;
    let cows = 0;
    for (let i = 0; i < guess.length; i++) {
      if (guess[i] === secret[i]) {
        bulls++;
      } else if (secret.includes(guess[i])) {
        cows++;
      }
    }
    return { bulls, cows };
  }
  
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { validateGuess, countBullsAndCows };
  }