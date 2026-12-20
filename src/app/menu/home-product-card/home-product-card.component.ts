import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MenuProduct } from '../../api/menu.service';
import { RouterLink } from '@angular/router';

@Component({ selector: 'app-home-product-card', imports: [RouterLink], templateUrl: './home-product-card.component.html', styleUrl: './home-product-card.component.css' })
export class HomeProductCardComponent {
  @Input({ required: true }) product!: MenuProduct;
  @Input() quantity = 0;
  @Output() add = new EventEmitter<void>();
  @Output() remove = new EventEmitter<void>();
}
