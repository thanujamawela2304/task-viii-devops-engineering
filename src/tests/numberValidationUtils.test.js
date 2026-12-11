import { describe, it, expect } from 'vitest';
import { isInteger, inRange } from '../validation/numberValidationUtils.js';

describe('isInteger()', () => {
  it('should return true for a positive integer', () => {
    expect(isInteger(5)).toBe(true);
  });

  it('should return true for zero', () => {
    expect(isInteger(0)).toBe(true);
  });

  it('should return true for a negative integer', () => {
    expect(isInteger(-2)).toBe(true);
  });

  it('should return false for a decimal number', () => {
    expect(isInteger(2.5)).toBe(false);
  });

  it('should return false for a numeric string', () => {
    expect(isInteger('5')).toBe(false);
  });

  it('should return false for NaN', () => {
    expect(isInteger(NaN)).toBe(false);
  });
});

describe('inRange()', () => {
  it('should return true for a value within the range', () => {
    expect(inRange(12, 5, 20)).toBe(true);
  });

  it('should return true for the minimum value', () => {
    expect(inRange(5, 5, 20)).toBe(true);
  });

  it('should return true for the maximum value', () => {
    expect(inRange(20, 5, 20)).toBe(true);
  });

  it('should return false for a value below the range', () => {
    expect(inRange(4, 5, 20)).toBe(false);
  });

  it('should return false for a value above the range', () => {
    expect(inRange(21, 5, 20)).toBe(false);
  });
});