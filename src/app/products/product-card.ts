import { Component, Input } from '@angular/core';
import { Product } from '../models/product';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.html',
  styleUrl: './product-card.scss',
})
export class ProductCard {
  @Input() produit!: Product;

  constructor(private cart: CartService) {}

  addToCart(): void {
    this.cart.add(this.produit);
  }
}