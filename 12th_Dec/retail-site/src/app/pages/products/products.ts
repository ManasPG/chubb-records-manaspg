import { Component } from '@angular/core';
import { ProductList } from '../../products/product-list/product-list';
import { Product } from '../../models/product';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [ProductList],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {
  products: Product[] = [
    {
      id: 1,
      name: 'Wireless Headphones',
      description: 'Premium wireless headphones',
      price: 1999,
      category: 'Electronics',
      image: 'https://placehold.co/300x200?text=Headphones',
      rating: 4.5,
    },
    {
      id: 2,
      name: 'Smart Watch',
      description: 'Fitness tracking smart watch',
      price: 2499,
      category: 'Electronics',
      image: 'https://placehold.co/300x200?text=Smart+Watch',
      rating: 4.2,
    },
    {
      id: 3,
      name: 'Running Shoes',
      description: 'Comfortable running shoes',
      price: 1599,
      category: 'Fashion',
      image: 'https://placehold.co/300x200?text=Shoes',
      rating: 4.7,
    },
    {
      id: 4,
      name: 'Backpack',
      description: 'Stylish everyday backpack',
      price: 999,
      category: 'Fashion',
      image: 'https://placehold.co/300x200?text=Backpack',
      rating: 4.1,
    },
  ];
}
