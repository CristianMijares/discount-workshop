const { calculateDiscount } = require('./calculateDiscount');

describe('calculateDiscount', () => {
  test('gold member gets 20% discount (pays 80%)', () => {
    const result = calculateDiscount(100, 'gold');
    expect(result).toBe(80);
  });

  test('silver member gets 10% discount (pays 90%)', () => {
    const result = calculateDiscount(100, 'silver');
    expect(result).toBe(90);
  });

  test('regular member gets no discount', () => {
    const result = calculateDiscount(100, 'regular');
    expect(result).toBe(100);
  });

  test('unknown member type gets no discount', () => {
    const result = calculateDiscount(100, 'unknown');
    expect(result).toBe(100);
  });

  test('undefined member type gets no discount', () => {
    const result = calculateDiscount(100, undefined);
    expect(result).toBe(100);
  });

  test('throws error for negative price', () => {
    expect(() => calculateDiscount(-10, 'gold')).toThrow();
  });

  test('throws error for zero price', () => {
    expect(() => calculateDiscount(0, 'gold')).toThrow();
  });

  test('rounds result to 2 decimal places', () => {
    const result = calculateDiscount(33.33, 'gold');
    expect(result).toBe(26.66);
  });

  test('rounds result correctly for silver member', () => {
    const result = calculateDiscount(33.33, 'silver');
    expect(result).toBe(30);
  });

  test('throws error with correct message for negative price', () => {
    expect(() => calculateDiscount(-10, 'gold')).toThrow('Price must be positive');
  });

  test('correctly calculates discount for decimal prices', () => {
    const result = calculateDiscount(10.50, 'gold');
    expect(result).toBe(8.40);
  });

  test('gold discount always produces result less than original price', () => {
    const originalPrice = 100;
    const result = calculateDiscount(originalPrice, 'gold');
    expect(result).toBeLessThan(originalPrice);
    expect(result).toBe(80);
  });
});
