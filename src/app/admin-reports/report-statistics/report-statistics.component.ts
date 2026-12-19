import { Component, Input } from '@angular/core';
import { SalesReport } from '../../api/admin-reports.service';

@Component({ selector: 'app-report-statistics', templateUrl: './report-statistics.component.html', styleUrl: './report-statistics.component.css' })
export class ReportStatisticsComponent { @Input({ required: true }) report!: SalesReport; }
