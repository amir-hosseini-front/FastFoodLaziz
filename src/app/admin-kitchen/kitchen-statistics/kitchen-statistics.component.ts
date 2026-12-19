import { Component, inject } from '@angular/core';
import { AdminKitchenService } from '../../api/admin-kitchen.service';

@Component({
  selector: 'app-kitchen-statistics',
  templateUrl: './kitchen-statistics.component.html',
  styleUrl: './kitchen-statistics.component.css'
})
export class KitchenStatisticsComponent {
  readonly kitchen = inject(AdminKitchenService);
}
