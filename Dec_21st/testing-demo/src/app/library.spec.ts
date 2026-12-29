import { beforeEach, describe, expect, it } from 'vitest';
import { Library } from './library';

describe('Library', () => {
  let library: Library;

  beforeEach(() => {
    library = new Library();
  });

  it('starts with 50 books', () => {
    expect(library.getAvailableBooks()).toBe(50);
  });

  it('adds 10 books', () => {
    library.addBooks(10);
    expect(library.getAvailableBooks()).toBe(60);
  });

  it('borrows 5 books', () => {
    library.borrowBooks(5);
    expect(library.getAvailableBooks()).toBe(45);
  });

  it('rejects borrowing more books than are available', () => {
    expect(() => library.borrowBooks(60)).toThrow(RangeError);
    expect(library.getAvailableBooks()).toBe(50);
  });

  it('returns 5 books after borrowing 10', () => {
    library.borrowBooks(10);
    library.returnBooks(5);
    expect(library.getAvailableBooks()).toBe(45);
  });

  it('reports that 20 books are available', () => {
    expect(library.isAvailable(20)).toBe(true);
  });

  it('reports that 100 books are unavailable', () => {
    expect(library.isAvailable(100)).toBe(false);
  });

  it('rejects adding a negative quantity', () => {
    expect(() => library.addBooks(-1)).toThrow(RangeError);
    expect(library.getAvailableBooks()).toBe(50);
  });

  it('allows borrowing all available books', () => {
    library.borrowBooks(50);
    expect(library.getAvailableBooks()).toBe(0);
    expect(library.isAvailable(1)).toBe(false);
  });

  it('accepts zero as a quantity', () => {
    library.addBooks(0);
    library.borrowBooks(0);
    library.returnBooks(0);
    expect(library.isAvailable(0)).toBe(true);
    expect(library.getAvailableBooks()).toBe(50);
  });

  it.each([-1, 1.5, NaN, Infinity])('rejects invalid quantities: %s', (quantity) => {
    expect(() => library.borrowBooks(quantity)).toThrow(RangeError);
    expect(() => library.returnBooks(quantity)).toThrow(RangeError);
    expect(() => library.isAvailable(quantity)).toThrow(RangeError);
    expect(() => library.addBooks(quantity)).toThrow(RangeError);
    expect(library.getAvailableBooks()).toBe(50);
  });
});
