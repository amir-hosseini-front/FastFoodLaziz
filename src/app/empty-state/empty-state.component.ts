import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({ selector: 'app-empty-state', imports: [RouterLink], templateUrl: './empty-state.component.html', styleUrl: './empty-state.component.css' })
export class EmptyStateComponent {
  @Input({ required: true }) kind: 'cart' | 'search' = 'search';
  @Output() showAll = new EventEmitter<void>();
}
