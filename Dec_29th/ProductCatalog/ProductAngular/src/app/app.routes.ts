
import { Routes } from '@angular/router';

import { Products } from './products/products';
import { ProductDetails } from './product-details/product-details';
import { ProductForm } from './product-form/product-form';

export const routes: Routes = [

  // Default route
  {
    path: '',
    redirectTo: 'products',
    pathMatch: 'full'
  },

  // Product listing
  {
    path: 'products',
    component: Products
  },

  // Add new product
  {
    path: 'products/new',
    component: ProductForm
  },

  // Edit existing product
  {
    path: 'products/edit/:id',
    component: ProductForm
  },

  // Product details - keep this last
  {
    path: 'products/:id',
    component: ProductDetails
  }

];
