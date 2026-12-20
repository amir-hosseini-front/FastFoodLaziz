import { isPlatformBrowser } from '@angular/common';
import { Component, OnInit, PLATFORM_ID, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthenticationService } from '../api/authentication.service';
import { OrderHistoryService, OrderStatus, SampleOrder } from '../api/order-history.service';

@Component({ selector: 'app-order-success', imports: [RouterLink], templateUrl: './order-success.component.html', styleUrl: './order-success.component.css' })
export class OrderSuccessComponent implements OnInit {
  private readonly authentication = inject(AuthenticationService);
  private readonly history = inject(OrderHistoryService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly platformIdentifier = inject(PLATFORM_ID);
  order: SampleOrder | undefined;
  isReady = false;

  receiptLabel(method: SampleOrder['receiptMethod']): string {
    return { delivery: 'ارسال', takeaway: 'بیرون‌بر', 'dine-in': 'حضوری' }[method ?? 'delivery'];
  }
  statusLabel(status: OrderStatus): string {
    return { preparing: 'در حال آماده‌سازی', delivery: 'در حال ارسال', delivered: 'تحویل‌شده', cancelled: 'لغوشده' }[status];
  }
  formatIdentifier(identifier: string): string {
    return identifier.replace(/[0-9]/g, digit => '۰۱۲۳۴۵۶۷۸۹'[Number(digit)]);
  }

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformIdentifier)) return;
    const customer = this.authentication.getCustomer();
    if (!customer) { this.router.navigate(['/authentication'], { queryParams: { returnTo: 'orders' } }); return; }
    this.history.load(customer.phoneNumber);
    const identifier = this.route.snapshot.paramMap.get('identifier');
    this.order = this.history.orders().find(item => item.identifier === identifier);
    this.isReady = true;
  }
}
