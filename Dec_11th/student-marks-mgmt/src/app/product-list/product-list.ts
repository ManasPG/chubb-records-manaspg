import { Component } from '@angular/core';

interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
}

type ProductCategory = 'Electronics' | 'Accessories' | 'Furniture';

@Component({
  selector: 'app-product-list',
  imports: [],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList {
  showProducts = true;

  products: Product[] = [
    { id: 101, name: 'Laptop', price: 55000, stock: 10 },
    { id: 102, name: 'Smartphone', price: 25000, stock: 3 },
    { id: 103, name: 'Keyboard', price: 1500, stock: 0 },
    { id: 104, name: 'Monitor', price: 12000, stock: 15 },
    { id: 105, name: 'Mouse', price: 800, stock: 2 }
  ];

  selectedCategory: ProductCategory = 'Electronics';

  toggleProducts(): void {
    this.showProducts = !this.showProducts;
  }

  deleteProduct(id: number): void {
    this.products = this.products.filter(product => product.id !== id);
  }

  clearProducts(): void {
    this.products = [];
  }

  selectCategory(category: ProductCategory): void {
    this.selectedCategory = category;
  }
}
