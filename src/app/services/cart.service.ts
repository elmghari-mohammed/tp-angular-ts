import { Injectable, signal, computed } from '@angular/core';
import { Product } from '../models/product';

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly itemsSignal = signal<Product[]>([]);

  readonly items = this.itemsSignal.asReadonly();
  readonly count = computed(() => this.itemsSignal().length);
  readonly total = computed(() =>
    this.itemsSignal().reduce((sum, product) => sum + product.price, 0),
  );

  add(product: Product): void {
    this.itemsSignal.update((items) => [...items, product]);
  }

  remove(productId: number): void {
    this.itemsSignal.update((items) =>
      items.filter((product) => product.id !== productId),
    );
  }

  clear(): void {
    this.itemsSignal.set([]);
  }
}