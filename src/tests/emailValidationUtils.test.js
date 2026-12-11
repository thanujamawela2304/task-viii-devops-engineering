import { describe, it, expect } from 'vitest';
import { isEmail } from '../validation/emailValidationUtils.js';

describe('isEmail()', () => {

  it('should return true for a valid email', () => {
    expect(isEmail('customer@gmail.com')).toBe(true);
  });

  it('should return false when @ symbol is missing', () => {
    expect(isEmail('customer.com')).toBe(false);
  });

  it('should return false for a string without email format', () => {
    expect(isEmail('hello')).toBe(false);
  });

  it('should return false when domain is missing', () => {
    expect(isEmail('customer@')).toBe(false);
  });

});
