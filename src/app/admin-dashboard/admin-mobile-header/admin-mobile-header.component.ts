import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-admin-mobile-header',
  templateUrl: './admin-mobile-header.component.html',
  styleUrl: './admin-mobile-header.component.css'
})
export class AdminMobileHeaderComponent {
  @Input() menuOpen = false;
  @Output() menuToggle = new EventEmitter<void>();
}

