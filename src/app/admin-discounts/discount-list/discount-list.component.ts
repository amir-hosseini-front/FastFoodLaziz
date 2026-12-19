import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { AdminDiscount, AdminDiscountsService, DiscountStatus } from '../../api/admin-discounts.service';

@Component({
  selector: 'app-discount-list',
  templateUrl: './discount-list.component.html',
  styleUrl: './discount-list.component.css'
})
export class DiscountListComponent {
  readonly service = inject(AdminDiscountsService);
  @Input() discounts: AdminDiscount[] = [];
  @Output() edit = new EventEmitter<AdminDiscount>();
  @Output() remove = new EventEmitter<AdminDiscount>();
  openActions: number | null = null;

  statusTitle(status: DiscountStatus): string {
    return { active: 'فعال', inactive: 'غیرفعال', expired: 'منقضی‌شده', exhausted: 'اتمام استفاده' }[status];
  }
  date(expiry: string): string {
    return expiry ? new Date(`${expiry}T12:00:00Z`).toLocaleDateString('fa-IR', { timeZone: 'Asia/Tehran' }) : 'بدون انقضا';
  }
}
