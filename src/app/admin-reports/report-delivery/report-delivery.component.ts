import { Component, Input } from '@angular/core';
import { ReportDelivery, SalesReport } from '../../api/admin-reports.service';

@Component({ selector: 'app-report-delivery', templateUrl: './report-delivery.component.html', styleUrl: './report-delivery.component.css' })
export class ReportDeliveryComponent {
  @Input({ required: true }) report!: SalesReport;
  title(delivery: ReportDelivery): string { return { delivery: 'ارسال', takeaway: 'بیرون‌بر', 'dine-in': 'حضوری' }[delivery]; }
  get gradient(): string {
    if (!this.report.count) return 'conic-gradient(#eee 0 100%)';
    const delivery = this.report.deliveries[0].count / this.report.count * 100;
    const takeaway = delivery + this.report.deliveries[1].count / this.report.count * 100;
    return `conic-gradient(#ed6200 0 ${delivery}%, #ffbd8e ${delivery}% ${takeaway}%, #ffe2ce ${takeaway}% 100%)`;
  }
}
