import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({ selector: 'app-home-navigation', imports: [RouterLink], templateUrl: './home-navigation.component.html', styleUrl: './home-navigation.component.css' })
export class HomeNavigationComponent {
  @Input() count = 0;
  @Input() total = 0;
  @Output() openCart = new EventEmitter<void>();
}
