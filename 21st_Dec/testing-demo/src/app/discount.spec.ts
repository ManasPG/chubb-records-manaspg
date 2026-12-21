import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { Discount } from './discount';

describe('Discount service', () => {
  it('returns a 10% discount', () => {
    expect(TestBed.inject(Discount).getDiscountPercentage()).toBe(10);
  });
});
