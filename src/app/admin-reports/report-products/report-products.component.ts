import { Component, Input } from '@angular/core';
import { ReportProduct } from '../../api/admin-reports.service';

@Component({ selector: 'app-report-products', templateUrl: './report-products.component.html', styleUrl: './report-products.component.css' })
export class ReportProductsComponent { @Input() products: ReportProduct[] = []; }
