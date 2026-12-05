const { countBullsAndCows, validateGuess } = require('../task4/script');

describe('countBullsAndCows', () => {
  test('средний ввод даёт ожидаемый результат (2 быка, 1 корова)', () => {
    expect(countBullsAndCows('1234', '1253')).toEqual({ bulls: 2, cows: 1 });
  });

  test('полное совпадение — 4 быка, 0 коров', () => {
    expect(countBullsAndCows('1234', '1234')).toEqual({ bulls: 4, cows: 0 });
  });

  test('нет совпадений — 0 быков, 0 коров', () => {
    expect(countBullsAndCows('1234', '5678')).toEqual({ bulls: 0, cows: 0 });
  });

  test('все цифры есть, но не на своих местах — 0 быков, 4 коровы', () => {
    expect(countBullsAndCows('1234', '4321')).toEqual({ bulls: 0, cows: 4 });
  });

  test('1 бык и 1 корова', () => {
    expect(countBullsAndCows('1234', '1356')).toEqual({ bulls: 1, cows: 1 });
  });

  test('детерминированность: повторный вызов даёт тот же результат', () => {
    expect(countBullsAndCows('5678', '5670')).toEqual(countBullsAndCows('5678', '5670'));
  });
});

describe('validateGuess', () => {
  test('корректный ввод из 4 уникальных цифр проходит валидацию', () => {
    expect(validateGuess('1234')).toEqual({ valid: true, error: '' });
  });

  test('пустая строка — ошибка', () => {
    const result = validateGuess('');
    expect(result.valid).toBe(false);
    expect(result.error).toBe('Введите число из 4 цифр.');
  });

  test('буквы и символы — ошибка «только цифры»', () => {
    const result = validateGuess('12a4');
    expect(result.valid).toBe(false);
    expect(result.error).toBe('Только цифры, без букв и символов.');
  });

  test('меньше 4 цифр — ошибка длины', () => {
    const result = validateGuess('123');
    expect(result.valid).toBe(false);
    expect(result.error).toBe('Нужно ровно 4 цифры.');
  });

  test('больше 4 цифр — ошибка длины', () => {
    const result = validateGuess('12345');
    expect(result.valid).toBe(false);
    expect(result.error).toBe('Нужно ровно 4 цифры.');
  });

  test('повторяющиеся цифры — ошибка уникальности', () => {
    const result = validateGuess('1123');
    expect(result.valid).toBe(false);
    expect(result.error).toBe('Цифры не должны повторяться.');
  });

  test('пробелы по краям обрезаются и ввод проходит', () => {
    expect(validateGuess('  1234  ')).toEqual({ valid: true, error: '' });
  });
});