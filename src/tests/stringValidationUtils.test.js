
import { describe, it, expect } from 'vitest';
import { isEmptyString } from '../validation/stringValidationUtils.js';

describe('isEmptyString()', () => {
  it('should return true for an empty string', () => {
    expect(isEmptyString('')).toBe(true);
  });

  it('should return true for a string containing only spaces', () => {
    expect(isEmptyString('   ')).toBe(true);
  });

  it('should return false for a string containing text', () => {
    expect(isEmptyString('Lahti Experience Hub')).toBe(false);
  });
});
