import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MenuCategory } from '../../api/menu.service';

@Component({ selector: 'app-home-categories', templateUrl: './home-categories.component.html', styleUrl: './home-categories.component.css' })
export class HomeCategoriesComponent {
  @Input({ required: true }) categories: MenuCategory[] = [];
  @Input() selectedCategory = 'all';
  @Output() categorySelected = new EventEmitter<string>();
}
