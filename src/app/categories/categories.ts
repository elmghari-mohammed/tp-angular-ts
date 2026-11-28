import { Component, input, output } from '@angular/core';
import { Category } from '../models/product';

@Component({
  selector: 'app-categories',
  templateUrl: './categories.html',
  styleUrl: './categories.scss',
})
export class Categories {
  readonly categories: Category[] = [
    { id: 'all', label: 'Toutes' },
    { id: 'fruits', label: 'Fruits' },
    { id: 'legumes', label: 'Légumes' },
    { id: 'boissons', label: 'Boissons' },
  ];

  readonly selected = input<string>('all');
  readonly selectedChange = output<string>();

  select(id: string): void {
    this.selectedChange.emit(id);
  }
}