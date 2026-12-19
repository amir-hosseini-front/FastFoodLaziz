import { isPlatformBrowser } from '@angular/common';
import { Component, OnInit, PLATFORM_ID, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthenticationService } from '../api/authentication.service';
import { MenuService } from '../api/menu.service';
import { OrderHistoryService, OrderStatus, SampleOrder } from '../api/order-history.service';

@Component({ selector: 'app-order-history', imports: [RouterLink], templateUrl: './order-history.component.html', styleUrl: './order-history.component.css' })
export class OrderHistoryComponent implements OnInit {
  readonly history = inject(OrderHistoryService);
  private readonly authentication = inject(AuthenticationService);
  private readonly menu = inject(MenuService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly platformIdentifier = inject(PLATFORM_ID);
  isReady = false;
  identifier = '';
  orderFilter: 'all' | OrderStatus = 'all';
  orderToCancel = '';
  readonly filters: { value: 'all' | OrderStatus; label: string; icon: string }[] = [
    { value: 'all', label: 'همه سفارش‌ها', icon: '▦' },
    { value: 'preparing', label: 'در حال آماده‌سازی', icon: '♨' },
    { value: 'delivery', label: 'در حال ارسال', icon: '♧' },
    { value: 'delivered', label: 'تحویل‌شده', icon: '✓' },
    { value: 'cancelled', label: 'لغوشده', icon: '×' }
  ];

  ngOnInit(): void {
    this.route.paramMap.subscribe(parameters => { this.identifier = parameters.get('identifier') ?? ''; });
    if (!isPlatformBrowser(this.platformIdentifier)) return;
    if (!this.authentication.isLoggedIn()) { this.router.navigate(['/authentication'], { queryParams: { returnTo: 'orders' } }); return; }
    const customer = this.authentication.getCustomer();
    if (customer) this.history.load(customer.phoneNumber);
    this.isReady = true;
  }
  get selectedOrder(): SampleOrder | undefined { return this.history.orders().find(order => order.identifier === this.identifier); }
  get visibleOrders(): SampleOrder[] { return this.history.orders().filter(order => this.orderFilter === 'all' || order.status === this.orderFilter); }
  statusLabel(status: OrderStatus): string { return { preparing: 'در حال آماده‌سازی', delivery: 'در حال ارسال', delivered: 'تحویل‌شده', cancelled: 'لغوشده' }[status]; }
  statusIcon(status: OrderStatus): string { return { preparing: '♨', delivery: '♧', delivered: '✓', cancelled: '×' }[status]; }
  formatPrice(price: number): string { return new Intl.NumberFormat('fa-IR').format(price); }
  reorder(order: SampleOrder): void {
    for (const item of order.items) this.menu.changeQuantity(item.productIdentifier, item.quantity);
    this.router.navigate(['/menu']);
  }
  cancelOrder(): void { this.history.cancel(this.orderToCancel); this.orderToCancel = ''; }
}
