
import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { Product } from '../models/product';
import { ProductService } from '../services/product';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css'
})
export class ProductDetails implements OnInit {

  product = signal<Product | null>(null);

  loading = signal<boolean>(false);

  errorMessage = signal<string>('');

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (!Number.isInteger(id) || id <= 0) {
      this.errorMessage.set('Invalid product ID.');
      return;
    }

    this.loadProduct(id);
  }

  loadProduct(id: number): void {
    this.loading.set(true);
    this.errorMessage.set('');

    this.productService.getProductById(id).subscribe({

      next: (data) => {
        this.product.set(data);
        this.loading.set(false);
      },

      error: (error) => {
        console.error('Error fetching product:', error);

        if (error.status === 404) {
          this.errorMessage.set('Product not found.');
        } else {
          this.errorMessage.set('Unable to load product details.');
        }

        this.loading.set(false);
      }

    });
  }
}
