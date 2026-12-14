import { Routes } from '@angular/router';
import { ProductDetails } from './product-details/product-details';
import { ProductList } from './product-list/product-list';

export const routes: Routes = [
  { path: '', redirectTo: 'products', pathMatch: 'full' },
  { path: 'products', component: ProductList },
  { path: 'products/:id', component: ProductDetails },
];
