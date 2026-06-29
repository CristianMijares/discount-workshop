function calculateDiscount(price, memberType) {
  if (price <= 0) {
    throw new Error('Price must be positive');
  }

  let multiplier = 1.0;

  if (memberType === 'gold') {
    multiplier = 0.8;
  } else if (memberType === 'silver') {
    multiplier = 0.9;
  }

  const result = price * multiplier;
  return Math.round(result * 100) / 100;
}

module.exports = { calculateDiscount };
