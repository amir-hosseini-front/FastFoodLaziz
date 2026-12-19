import { Component, inject } from '@angular/core';
import { AdminDashboardService } from '../../api/admin-dashboard.service';

@Component({
  selector: 'app-admin-recent-orders',
  templateUrl: './admin-recent-orders.component.html',
  styleUrl: './admin-recent-orders.component.css'
})
export class AdminRecentOrdersComponent {
  readonly dashboard = inject(AdminDashboardService);
}

