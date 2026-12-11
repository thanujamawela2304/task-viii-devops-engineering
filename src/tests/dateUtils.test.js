
import { describe, it, expect } from 'vitest';
import { isBefore, isAfter, isSameDay } from '../dates/compareDateUtils.js';

describe('isBefore()', () => {
  it('should return true when the first date is before the second date', () => {
    expect(isBefore(
      new Date('2026-12-01'),
      new Date('2026-12-08')
    )).toBe(true);
  });

  it('should return false when the first date is after the second date', () => {
    expect(isBefore(
      new Date('2026-12-10'),
      new Date('2026-12-08')
    )).toBe(false);
  });

  it('should return false when both dates are the same', () => {
    expect(isBefore(
      new Date('2026-12-08'),
      new Date('2026-12-08')
    )).toBe(false);
  });

  it('should return true when the first date is one day earlier', () => {
    expect(isBefore(
      new Date('2026-12-07'),
      new Date('2026-12-08')
    )).toBe(true);
  });
});

describe('isAfter()', () => {
  it('should return true when the first date is after the second date', () => {
    expect(isAfter(
      new Date('2026-12-10'),
      new Date('2026-12-08')
    )).toBe(true);
  });

  it('should return false when the first date is before the second date', () => {
    expect(isAfter(
      new Date('2026-12-07'),
      new Date('2026-12-08')
    )).toBe(false);
  });

  it('should return false when both dates are the same', () => {
    expect(isAfter(
      new Date('2026-12-08'),
      new Date('2026-12-08')
    )).toBe(false);
  });

  it('should return true when the first date is one day later', () => {
    expect(isAfter(
      new Date('2026-12-09'),
      new Date('2026-12-08')
    )).toBe(true);
  });
});

describe('isSameDay()', () => {
  it('should return true for the same date', () => {
    expect(isSameDay(
      new Date('2026-12-10'),
      new Date('2026-12-10')
    )).toBe(true);
  });

  it('should return false for different dates', () => {
    expect(isSameDay(
      new Date('2026-12-10'),
      new Date('2026-12-11')
    )).toBe(false);
  });

  it('should return false for different dates on the same weekday', () => {
    expect(isSameDay(
      new Date('2026-12-10'),
      new Date('2026-12-17')
    )).toBe(false);
  });

  it('should return false for different months', () => {
    expect(isSameDay(
      new Date('2026-12-10'),
      new Date('2027-01-10')
    )).toBe(false);
  });

  it('should return false for different years', () => {
    expect(isSameDay(
      new Date('2026-12-10'),
      new Date('2025-12-10')
    )).toBe(false);
  });
});
