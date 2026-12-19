import { Component, Input } from '@angular/core';
import { ReportDay } from '../../api/admin-reports.service';

@Component({ selector: 'app-report-daily', templateUrl: './report-daily.component.html', styleUrl: './report-daily.component.css' })
export class ReportDailyComponent {
  @Input() daily: ReportDay[] = [];
  date(value: string): string { return new Date(`${value}T12:00:00Z`).toLocaleDateString('fa-IR', { timeZone: 'Asia/Tehran', month: 'numeric', day: 'numeric', weekday: 'short' }); }
}
