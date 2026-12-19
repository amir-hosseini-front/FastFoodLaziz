import { Component, inject } from '@angular/core';
import { AdminDashboardService } from '../../api/admin-dashboard.service';

@Component({
  selector: 'app-admin-statistics',
  templateUrl: './admin-statistics.component.html',
  styleUrl: './admin-statistics.component.css'
})
export class AdminStatisticsComponent {
  readonly dashboard = inject(AdminDashboardService);
}

