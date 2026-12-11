
import { describe, it, expect } from 'vitest';
import { multiply } from '../math/basicMathUtils.js';

describe('multiply()', () => {
  it('should multiply two positive numbers', () => {
    expect(multiply(25, 4)).toBe(100);
  });

  it('should multiply decimal numbers', () => {
    expect(multiply(19.5, 2)).toBe(39);
  });

  it('should return zero when one number is zero', () => {
    expect(multiply(25, 0)).toBe(0);
  });

  it('should multiply a negative number', () => {
    expect(multiply(-3, 4)).toBe(-12);
  });

  it('should multiply two negative numbers', () => {
    expect(multiply(-3, -4)).toBe(12);
  });
});
