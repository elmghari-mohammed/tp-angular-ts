import { Component, signal } from '@angular/core';
import { Aside } from '../aside/aside';
import { Categories } from '../categories/categories';
import { Products } from '../products/products';
import { Cart } from '../cart/cart';

@Component({
  imports: [Aside, Categories, Products, Cart],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home {
  readonly selectedCategory = signal('all');
}