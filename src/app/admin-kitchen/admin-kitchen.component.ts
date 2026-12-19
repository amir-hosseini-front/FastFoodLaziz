import { Component } from '@angular/core';
import { AdminIconsComponent } from '../admin-dashboard/admin-icons/admin-icons.component';
import { AdminSidebarComponent } from '../admin-dashboard/admin-sidebar/admin-sidebar.component';
import { AdminMobileHeaderComponent } from '../admin-dashboard/admin-mobile-header/admin-mobile-header.component';
import { KitchenStatisticsComponent } from './kitchen-statistics/kitchen-statistics.component';
import { KitchenBoardComponent } from './kitchen-board/kitchen-board.component';

@Component({
  selector: 'app-admin-kitchen',
  imports: [AdminIconsComponent, AdminSidebarComponent, AdminMobileHeaderComponent, KitchenStatisticsComponent, KitchenBoardComponent],
  templateUrl: './admin-kitchen.component.html',
  styleUrl: './admin-kitchen.component.css'
})
export class AdminKitchenComponent {
  menuOpen = false;
}
