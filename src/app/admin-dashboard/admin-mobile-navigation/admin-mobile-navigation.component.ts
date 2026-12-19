import { Component, EventEmitter, Output } from '@angular/core';
import { adminNavigation } from '../admin-navigation';

@Component({
  selector: 'app-admin-mobile-navigation',
  templateUrl: './admin-mobile-navigation.component.html',
  styleUrl: './admin-mobile-navigation.component.css'
})
export class AdminMobileNavigationComponent {
  @Output() menuToggle = new EventEmitter<void>();
  readonly navigation = adminNavigation;
}

