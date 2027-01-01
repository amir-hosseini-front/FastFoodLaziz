import { Component, Input, inject } from '@angular/core';
import { adminNavigation } from '../admin-navigation';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-admin-sidebar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './admin-sidebar.component.html',
  styleUrl: './admin-sidebar.component.css'
})
export class AdminSidebarComponent {
  @Input() menuOpen = false;
  readonly navigation = adminNavigation;
  private readonly router = inject(Router);
  productsOpen = ['/admin/selection-groups', '/admin/products', '/admin/extra-items', '/admin/custom-pizza'].some(path => this.router.url.startsWith(path));
}

