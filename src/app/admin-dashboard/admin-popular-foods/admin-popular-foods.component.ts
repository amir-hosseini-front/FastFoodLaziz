import { Component, inject } from '@angular/core';
import { AdminDashboardService } from '../../api/admin-dashboard.service';

@Component({
  selector: 'app-admin-popular-foods',
  templateUrl: './admin-popular-foods.component.html',
  styleUrl: './admin-popular-foods.component.css'
})
export class AdminPopularFoodsComponent {
  readonly dashboard = inject(AdminDashboardService);
}

