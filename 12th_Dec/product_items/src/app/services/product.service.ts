import { Injectable } from '@angular/core';

export interface Product {
  readonly id: number;
  readonly name: string;
  readonly price: number;
}

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly products: readonly Product[] = [
    { id: 101, name: 'Laptop', price: 55000 },
    { id: 102, name: 'Smartphone', price: 25000 },
    { id: 103, name: 'Monitor', price: 12000 },
    { id: 104, name: 'Keyboard', price: 1500 },
    { id: 105, name: 'Mouse', price: 800 },
  ];

  getProducts(): readonly Product[] {
    return this.products;
  }

  getProductById(id: number): Product | undefined {
    return this.products.find((product) => product.id === id);
  }
}
