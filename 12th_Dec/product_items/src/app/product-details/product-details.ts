import { CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-product-details',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails {
  private readonly productService = inject(ProductService);
  private readonly route = inject(ActivatedRoute);

  protected readonly product = toSignal(
    this.route.paramMap.pipe(
      map((params) => this.productService.getProductById(Number(params.get('id')))),
    ),
  );
}
