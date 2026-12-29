
import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import { Product } from '../models/product';
import { ProductService } from '../services/product';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products implements OnInit {

  products = signal<Product[]>([]);

  loading = signal<boolean>(false);

  errorMessage = signal<string>('');

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.loading.set(true);
    this.errorMessage.set('');

    this.productService.getProducts().subscribe({

      next: (data) => {
        console.log('Products received:', data);

        this.products.set(data);
        this.loading.set(false);
      },

      error: (error) => {
        console.error('API Error:', error);

        this.errorMessage.set('Unable to load products. Please try again.');
        this.loading.set(false);
      }

    });
  }


deleteProduct(id: number): void {

  const confirmed = window.confirm(
    'Are you sure you want to delete this product?'
  );

  if (!confirmed) {
    return;
  }

  this.productService.deleteProduct(id).subscribe({

    next: () => {
      console.log('Product deleted successfully:', id);

      this.products.update(products =>
        products.filter(product => product.id !== id)
      );
    },

    error: (error) => {
      console.error('Delete error:', error);

      this.errorMessage.set(
        error.status === 404
          ? 'Product not found.'
          : 'Unable to delete product.'
      );
    }

  });

}

}
