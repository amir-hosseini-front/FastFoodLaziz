import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CustomerSummary } from '../../api/admin-customers.service';

@Component({
  selector: 'app-customer-list',
  templateUrl: './customer-list.component.html',
  styleUrl: './customer-list.component.css'
})
export class CustomerListComponent {
  @Input() customers: CustomerSummary[] = [];
  @Output() edit = new EventEmitter<CustomerSummary>();
  @Output() remove = new EventEmitter<CustomerSummary>();
  openActions: number | null = null;
}
