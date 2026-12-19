import { Injectable, computed, inject, signal } from '@angular/core';
import { AdminNewOrderService } from './admin-new-order.service';

export type KitchenOrderStatus = 'new' | 'preparing' | 'ready' | 'delivered';
export interface KitchenOrderItem { title: string; quantity: number; description: string; }
export interface KitchenOrder {
  identifier: string;
  number: string;
  status: KitchenOrderStatus;
  orderType: string;
  elapsed: string;
  preparationMinutes?: number;
  items: KitchenOrderItem[];
}

@Injectable({ providedIn: 'root' })
export class AdminKitchenService {
  private readonly newOrderService = inject(AdminNewOrderService);
  private readonly changes = signal<Record<string, KitchenOrderStatus>>({});
  private readonly sampleOrders: KitchenOrder[] = [
    { identifier: 'sample-4873', number: '۴۸۷۳', status: 'new', orderType: 'ارسال', elapsed: '۲ دقیقه', items: [{ title: 'پیتزا پپرونی', quantity: 1, description: 'سایز بزرگ، پنیر اضافه' }, { title: 'سالاد سزار', quantity: 1, description: '' }] },
    { identifier: 'sample-4874', number: '۴۸۷۴', status: 'new', orderType: 'میز ۵', elapsed: '۱ دقیقه', items: [{ title: 'برگر مخصوص لذیذ', quantity: 1, description: 'دوبل، پنیر اضافه' }] },
    { identifier: 'sample-4871', number: '۴۸۷۱', status: 'preparing', orderType: 'بیرون‌بر', elapsed: '۸ دقیقه', items: [{ title: 'مرغ سوخاری', quantity: 2, description: '' }, { title: 'سیب‌زمینی سرخ‌کرده', quantity: 1, description: 'سایز بزرگ' }] },
    { identifier: 'sample-4872', number: '۴۸۷۲', status: 'preparing', orderType: 'میز ۳', elapsed: '۶ دقیقه', items: [{ title: 'پیتزا مارگاریتا', quantity: 1, description: 'سایز متوسط، پنیر اضافه' }] },
    { identifier: 'sample-4870', number: '۴۸۷۰', status: 'ready', orderType: 'ارسال', elapsed: '۱۳ دقیقه', preparationMinutes: 12, items: [{ title: 'پیتزا چیکن', quantity: 1, description: 'سایز بزرگ، پنیر اضافه' }, { title: 'نوشابه خانواده', quantity: 1, description: '' }] },
    { identifier: 'sample-4869', number: '۴۸۶۹', status: 'delivered', orderType: 'بیرون‌بر', elapsed: '۱۸ دقیقه', preparationMinutes: 12, items: [{ title: 'برگر کلاسیک', quantity: 1, description: '' }, { title: 'سیب‌زمینی سرخ‌کرده', quantity: 1, description: 'سایز متوسط' }] }
  ];
  readonly orders = computed(() => {
    const createdOrders: KitchenOrder[] = this.newOrderService.orders().map(order => ({
      identifier: `order-${order.identifier}`, number: order.identifier.toLocaleString('fa-IR'), status: 'new',
      orderType: order.details.orderType === 'delivery' ? 'ارسال' : order.details.orderType === 'takeaway' ? 'بیرون‌بر' : 'حضوری',
      elapsed: 'تازه ثبت‌شده',
      items: order.items.map(item => ({ title: item.product.title, quantity: item.quantity, description: item.selections.map(selection => selection.option).join('، ') }))
    }));
    return [...createdOrders, ...this.sampleOrders].map(order => ({ ...order, status: this.changes()[order.identifier] ?? order.status }));
  });
  readonly activeCount = computed(() => this.orders().filter(order => order.status !== 'delivered').length);
  readonly readyCount = computed(() => this.orders().filter(order => order.status === 'ready').length);
  readonly averageMinutes = computed(() => {
    const times = this.orders().map(order => order.preparationMinutes).filter((minutes): minutes is number => minutes !== undefined);
    return times.length ? Math.round(times.reduce((total, minutes) => total + minutes, 0) / times.length) : null;
  });

  advance(order: KitchenOrder): void {
    const next: Partial<Record<KitchenOrderStatus, KitchenOrderStatus>> = { new: 'preparing', preparing: 'ready', ready: 'delivered' };
    const status = next[order.status];
    if (status) this.setStatus(order.identifier, status);
  }

  setStatus(identifier: string, status: KitchenOrderStatus): void {
    if (this.orders().some(order => order.identifier === identifier)) {
      this.changes.update(changes => ({ ...changes, [identifier]: status }));
    }
  }
}
