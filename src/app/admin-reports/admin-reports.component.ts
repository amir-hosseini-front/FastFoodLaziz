import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AdminReportsService } from '../api/admin-reports.service';
import { AdminIconsComponent } from '../admin-dashboard/admin-icons/admin-icons.component';
import { AdminSidebarComponent } from '../admin-dashboard/admin-sidebar/admin-sidebar.component';
import { AdminMobileHeaderComponent } from '../admin-dashboard/admin-mobile-header/admin-mobile-header.component';
import { ReportStatisticsComponent } from './report-statistics/report-statistics.component';
import { ReportSalesChartComponent } from './report-sales-chart/report-sales-chart.component';
import { ReportDeliveryComponent } from './report-delivery/report-delivery.component';
import { ReportProductsComponent } from './report-products/report-products.component';
import { ReportDailyComponent } from './report-daily/report-daily.component';

@Component({
  selector: 'app-admin-reports',
  imports: [FormsModule, AdminIconsComponent, AdminSidebarComponent, AdminMobileHeaderComponent, ReportStatisticsComponent, ReportSalesChartComponent, ReportDeliveryComponent, ReportProductsComponent, ReportDailyComponent],
  templateUrl: './admin-reports.component.html',
  styleUrl: './admin-reports.component.css'
})
export class AdminReportsComponent {
  readonly service = inject(AdminReportsService);
  readonly days = signal(7);
  readonly source = signal('all');
  readonly delivery = signal('all');
  readonly report = computed(() => this.service.report(this.days(), this.source(), this.delivery()));
  menuOpen = false;
}
