const validator = {
  isNonEmptyString(value) {
    return typeof value === 'string' && value.trim().length > 0;
  },
  isPositiveNumber(value) {
    return typeof value === 'number' && value > 0;
  },
  isValidEmail(value) {
    return typeof value === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  },
  isISODate(value) {
    return typeof value === 'string' && !isNaN(Date.parse(value));
  }
};

module.exports = validator;
