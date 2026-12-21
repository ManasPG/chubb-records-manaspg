import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Library {
  private availableBooks = 50;

  getAvailableBooks(): number {
    return this.availableBooks;
  }

  addBooks(quantity: number): void {
    this.validateQuantity(quantity);
    this.availableBooks += quantity;
  }

  borrowBooks(quantity: number): void {
    if (!this.isAvailable(quantity)) {
      throw new RangeError('Not enough books available');
    }

    this.availableBooks -= quantity;
  }

  returnBooks(quantity: number): void {
    this.validateQuantity(quantity);
    this.availableBooks += quantity;
  }

  isAvailable(quantity: number): boolean {
    this.validateQuantity(quantity);
    return quantity <= this.availableBooks;
  }

  private validateQuantity(quantity: number): void {
    if (!Number.isInteger(quantity) || quantity < 0) {
      throw new RangeError('Quantity must be a non-negative integer');
    }
  }
}
