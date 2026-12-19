import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MenuProduct } from '../../api/menu.service';

@Component({ selector: 'app-home-product-card', templateUrl: './home-product-card.component.html', styleUrl: './home-product-card.component.css' })
export class HomeProductCardComponent {
  @Input({ required: true }) product!: MenuProduct;
  @Input() quantity = 0;
  @Output() add = new EventEmitter<void>();
  @Output() remove = new EventEmitter<void>();
}
