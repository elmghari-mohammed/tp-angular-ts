import { Component, input } from '@angular/core';
import { ProductCard } from './product-card';
import { Product } from '../models/product';

@Component({
  selector: 'app-products',
  imports: [ProductCard],
  templateUrl: './products.html',
  styleUrl: './products.scss',
})
export class Products {
  readonly category = input<string>('all');

  readonly products: Product[] = [
    { id: 1, name: 'Pomme', price: 1.2, category: 'fruits' },
    { id: 2, name: 'Banane', price: 1.5, category: 'fruits' },
    { id: 3, name: 'Carotte', price: 0.9, category: 'legumes' },
    { id: 4, name: 'Tomate', price: 1.1, category: 'legumes' },
    { id: 5, name: 'Jus d’orange', price: 2.5, category: 'boissons' },
    { id: 6, name: 'Eau', price: 0.8, category: 'boissons' },
  ];

  get filtered(): Product[] {
    const cat = this.category();
    return cat === 'all' ? this.products : this.products.filter((p) => p.category === cat);
  }
}