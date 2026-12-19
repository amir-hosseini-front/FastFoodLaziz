import { Component } from '@angular/core';
import { AdminIconsComponent } from './admin-icons/admin-icons.component';
import { AdminSidebarComponent } from './admin-sidebar/admin-sidebar.component';
import { AdminMobileHeaderComponent } from './admin-mobile-header/admin-mobile-header.component';
import { AdminHeaderComponent } from './admin-header/admin-header.component';
import { AdminStatisticsComponent } from './admin-statistics/admin-statistics.component';
import { AdminPopularFoodsComponent } from './admin-popular-foods/admin-popular-foods.component';
import { AdminSalesChartComponent } from './admin-sales-chart/admin-sales-chart.component';
import { AdminRecentOrdersComponent } from './admin-recent-orders/admin-recent-orders.component';
import { AdminMobileNavigationComponent } from './admin-mobile-navigation/admin-mobile-navigation.component';

@Component({
  selector: 'app-admin-dashboard',
  imports: [AdminIconsComponent, AdminSidebarComponent, AdminMobileHeaderComponent, AdminHeaderComponent, AdminStatisticsComponent, AdminPopularFoodsComponent, AdminSalesChartComponent, AdminRecentOrdersComponent, AdminMobileNavigationComponent],
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.css'
})
export class AdminDashboardComponent {
  menuOpen = false;

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }
}
