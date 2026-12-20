import { isPlatformBrowser } from '@angular/common';
import { Component, OnInit, PLATFORM_ID, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthenticationService } from '../api/authentication.service';
import { MenuService } from '../api/menu.service';
import { OrderHistoryService, OrderStatus, SampleOrder, SampleOrderItem } from '../api/order-history.service';
import { HomeNavigationComponent } from '../menu/home-navigation/home-navigation.component';

@Component({ selector: 'app-order-history', imports: [RouterLink, HomeNavigationComponent], templateUrl: './order-history.component.html', styleUrl: './order-history.component.css' })
export class OrderHistoryComponent implements OnInit {
  readonly history = inject(OrderHistoryService);
  private readonly authentication = inject(AuthenticationService);
  private readonly menu = inject(MenuService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly platformIdentifier = inject(PLATFORM_ID);
  isReady = false;
  identifier = '';
  orderFilter: 'current' | 'past' = 'current';
  orderToCancel = '';
  readonly stages = [
    { title: 'ثبت سفارش', description: 'سفارش نمونه ثبت شد.' },
    { title: 'در حال آماده‌سازی', description: 'سفارش نمونه در حال آماده‌سازی است.' },
    { title: 'در حال ارسال', description: 'وضعیت نمونهٔ سفارش در حال ارسال است.' },
    { title: 'تحویل‌شده', description: 'وضعیت نمونهٔ سفارش تحویل‌شده است.' }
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
  get visibleOrders(): SampleOrder[] { return this.history.orders().filter(order => this.orderFilter === 'current' ? order.status === 'preparing' || order.status === 'delivery' : order.status === 'delivered' || order.status === 'cancelled'); }
  statusLabel(status: OrderStatus): string { return { preparing: 'در حال آماده‌سازی', delivery: 'در حال ارسال', delivered: 'تحویل‌شده', cancelled: 'لغوشده' }[status]; }
  formatPrice(price: number): string { return new Intl.NumberFormat('fa-IR').format(price); }
  formatIdentifier(identifier: string): string { return identifier.replace(/[0-9]/g, digit => '۰۱۲۳۴۵۶۷۸۹'[Number(digit)]); }
  stageIndex(status: OrderStatus): number { return { preparing: 1, delivery: 2, delivered: 3, cancelled: 0 }[status]; }
  receiptLabel(method: SampleOrder['receiptMethod']): string { return { delivery: 'ارسال', takeaway: 'بیرون‌بر', 'dine-in': 'حضوری' }[method ?? 'delivery']; }
  imageUrl(item: SampleOrderItem): string | undefined { return item.imageUrl ?? this.menu.products.find(product => product.identifier === item.productIdentifier)?.imageUrl; }
  reorder(order: SampleOrder): void {
    for (const item of order.items) this.menu.addToCart(item.productIdentifier, item.quantity, item.selections ?? [], item.note ?? '');
    this.router.navigate(['/menu']);
  }
  cancelOrder(): void { this.history.cancel(this.orderToCancel); this.orderToCancel = ''; }
}
