
import { describe, it, expect } from 'vitest';
import { groupBy, partition } from '../collections/groupCollectionUtils.js';

describe('groupBy()', () => {
  it('should group bookings by service', () => {
    const bookings = [
      { customer: 'Anna', service: 'Sauna' },
      { customer: 'John', service: 'Birthday Party' },
      { customer: 'Mary', service: 'Sauna' },
      { customer: 'Peter', service: 'Kids Play' },
      { customer: 'Sarah', service: 'Corporate Event' },
      { customer: 'David', service: 'Birthday Party' }
    ];

    const result = groupBy(bookings, 'service');

    expect(result.Sauna).toHaveLength(2);
    expect(result['Birthday Party']).toHaveLength(2);
    expect(result['Kids Play']).toHaveLength(1);
    expect(result['Corporate Event']).toHaveLength(1);
  });

  it('should keep all bookings with the same service', () => {
    const bookings = [
      { customer: 'Anna', service: 'Sauna' },
      { customer: 'John', service: 'Sauna' }
    ];

    const result = groupBy(bookings, 'service');

    expect(result.Sauna).toHaveLength(2);
  });

  it('should return an empty object for an empty array', () => {
    expect(groupBy([], 'service')).toEqual({});
  });
});


describe('partition()', () => {
  it('should separate paid and unpaid bookings', () => {
    const bookings = [
      { customer: 'Anna', paid: true },
      { customer: 'John', paid: false },
      { customer: 'Mary', paid: true },
      { customer: 'Peter', paid: false }
    ];

    const [paid, unpaid] = partition(
      bookings,
      booking => booking.paid
    );

    expect(paid).toHaveLength(2);
    expect(unpaid).toHaveLength(2);
  });

  it('should return an empty fail group when all bookings are paid', () => {
    const bookings = [
      { customer: 'Anna', paid: true },
      { customer: 'Mary', paid: true }
    ];

    const [paid, unpaid] = partition(
      bookings,
      booking => booking.paid
    );

    expect(paid).toHaveLength(2);
    expect(unpaid).toHaveLength(0);
  });

  it('should return an empty pass group when no bookings are paid', () => {
    const bookings = [
      { customer: 'John', paid: false },
      { customer: 'Peter', paid: false }
    ];

    const [paid, unpaid] = partition(
      bookings,
      booking => booking.paid
    );

    expect(paid).toHaveLength(0);
    expect(unpaid).toHaveLength(2);
  });
});

