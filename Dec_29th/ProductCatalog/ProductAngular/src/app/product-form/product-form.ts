
import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { ProductService } from '../services/product';
import { Product } from '../models/product';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './product-form.html',
  styleUrl: './product-form.css'
})
export class ProductForm implements OnInit {

  productForm: FormGroup;

  isEditMode = false;
  productId: number | null = null;

  loading = signal<boolean>(false);
  errorMessage = signal<string>('');

  constructor(
    private fb: FormBuilder,
    private productService: ProductService,
    private route: ActivatedRoute,
    private router: Router
  ) {

    this.productForm = this.fb.group({

      title: ['', Validators.required],

      description: ['', Validators.required],

      category: ['', Validators.required],

      price: [0, [
        Validators.required,
        Validators.min(0.01)
      ]],

      stock: [0, [
        Validators.required,
        Validators.min(0)
      ]],

      thumbnail: ['', [
        Validators.required,
        Validators.pattern(/^https?:\/\/.+/i)
      ]]

    });

  }

  ngOnInit(): void {

    const id = this.route.snapshot.paramMap.get('id');

    if (id !== null) {

      this.productId = Number(id);

      if (!Number.isInteger(this.productId) || this.productId <= 0) {
        this.errorMessage.set('Invalid product ID.');
        return;
      }

      this.isEditMode = true;

      this.loadProduct(this.productId);
    }

  }

  loadProduct(id: number): void {

    this.loading.set(true);

    this.productService.getProductById(id).subscribe({

      next: (product) => {

        this.productForm.patchValue({
          title: product.title,
          description: product.description,
          category: product.category,
          price: product.price,
          stock: product.stock,
          thumbnail: product.thumbnail
        });

        this.loading.set(false);

      },

      error: (error) => {

        console.error(error);

        this.errorMessage.set(
          error.status === 404
            ? 'Product not found.'
            : 'Unable to load product.'
        );

        this.loading.set(false);

      }

    });

  }

  onSubmit(): void {

    if (this.productForm.invalid) {

      this.productForm.markAllAsTouched();
      return;

    }

    this.loading.set(true);
    this.errorMessage.set('');

    const formData = this.productForm.getRawValue();

    if (this.isEditMode && this.productId !== null) {

      const updatedProduct: Product = {
        id: this.productId,
        ...formData
      };

      this.productService.updateProduct(
        this.productId,
        updatedProduct
      ).subscribe({

        next: () => {
          this.router.navigate(['/products']);
        },

        error: (error) => {
          console.error(error);
          this.errorMessage.set('Unable to update product.');
          this.loading.set(false);
        }

      });

    } else {

      this.productService.addProduct(formData).subscribe({

        next: () => {
          this.router.navigate(['/products']);
        },

        error: (error) => {
          console.error(error);
          this.errorMessage.set('Unable to create product.');
          this.loading.set(false);
        }

      });

    }

  }

}
