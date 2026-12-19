import { Component, Input } from '@angular/core';
import { ReportDay } from '../../api/admin-reports.service';

interface ChartPoint { position: number; height: number; label: string; sales: number; }

@Component({ selector: 'app-report-sales-chart', templateUrl: './report-sales-chart.component.html', styleUrl: './report-sales-chart.component.css' })
export class ReportSalesChartComponent {
  @Input() set daily(daily: ReportDay[]) {
    const bucketCount = Math.min(7, daily.length);
    const buckets = Array.from({ length: bucketCount }, () => ({ sales: 0, date: '' }));
    daily.forEach((day, dayIndex) => { const bucket = buckets[Math.floor(dayIndex * bucketCount / daily.length)]; bucket.sales += day.sales; bucket.date = day.date; });
    const maximum = Math.max(1, ...buckets.map(bucket => bucket.sales));
    this.points = buckets.map((bucket, bucketIndex) => ({ position: bucketCount === 1 ? 300 : bucketIndex * 600 / (bucketCount - 1), height: 160 - bucket.sales / maximum * 130, label: new Date(`${bucket.date}T12:00:00Z`).toLocaleDateString('fa-IR', { timeZone: 'Asia/Tehran', month: 'numeric', day: 'numeric' }), sales: bucket.sales }));
    this.path = this.points.map((point, index) => `${index ? 'L' : 'M'} ${point.position} ${point.height}`).join(' ');
  }
  points: ChartPoint[] = [];
  path = '';
}
