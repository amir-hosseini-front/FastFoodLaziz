import { isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';

export type OrderStatus = 'preparing' | 'delivery' | 'delivered' | 'cancelled';
export interface SampleOrderItem { productIdentifier: string; title: string; quantity: number; price: number; image: string; imageUrl?: string; selections?: { group: string; option: string; price: number }[]; note?: string; }
export interface SampleOrder { identifier: string; date: string; time: string; status: OrderStatus; address: string; items: SampleOrderItem[]; deliveryFee?: number; discountAmount?: number; discountCode?: string; receiptMethod?: 'delivery' | 'takeaway' | 'dine-in'; }

@Injectable({ providedIn: 'root' })
export class OrderHistoryService {
  private readonly platformIdentifier = inject(PLATFORM_ID);
  private activePhoneNumber = '';
  private readonly sampleOrders: SampleOrder[] = [
    { identifier: '37497', date: '۲۸ آبان ۱۴۰۴', time: '۱۹:۳۰', status: 'delivered', address: 'تهران، خیابان بهار، پلاک ۱۲۳', items: [{ productIdentifier: 'classic-burger', title: 'چیزبرگر کلاسیک', quantity: 1, price: 149000, image: '🍔' }, { productIdentifier: 'french-fries', title: 'سیب‌زمینی سرخ‌کرده', quantity: 1, price: 49000, image: '🍟' }, { productIdentifier: 'cola', title: 'نوشابه کولا', quantity: 1, price: 29000, image: '🥤' }] },
    { identifier: '37496', date: '۲۸ آبان ۱۴۰۴', time: '۱۸:۱۰', status: 'delivery', address: 'تهران، خیابان بهار، پلاک ۱۲۳', items: [{ productIdentifier: 'special-burger', title: 'چیزبرگر ویژه', quantity: 1, price: 169000, image: '🍔' }, { productIdentifier: 'french-fries', title: 'سیب‌زمینی سرخ‌کرده', quantity: 1, price: 49000, image: '🍟' }, { productIdentifier: 'cola', title: 'نوشابه کولا', quantity: 1, price: 29000, image: '🥤' }] },
    { identifier: '37495', date: '۲۷ آبان ۱۴۰۴', time: '۲۰:۴۵', status: 'preparing', address: 'تهران، خیابان سرو، پلاک ۴۵۶', items: [{ productIdentifier: 'pepperoni-pizza', title: 'پیتزا پپرونی', quantity: 1, price: 219000, image: '🍕' }, { productIdentifier: 'seasonal-salad', title: 'سالاد فصل', quantity: 1, price: 39000, image: '🥗' }] }
  ];
  readonly orders = signal<SampleOrder[]>([]);

  load(phoneNumber: string): void {
    if (this.activePhoneNumber === phoneNumber) return;
    this.activePhoneNumber = phoneNumber;
    let savedOrders: SampleOrder[] = [];
    if (isPlatformBrowser(this.platformIdentifier)) {
      try { const stored = JSON.parse(localStorage.getItem('fast-food-laziz-orders-' + phoneNumber) ?? '[]'); savedOrders = Array.isArray(stored) ? stored : []; } catch { savedOrders = []; }
    }
    this.orders.set([...savedOrders, ...this.sampleOrders.map(order => ({ ...order }))]);
  }

  add(order: SampleOrder): void { this.orders.update(orders => [order, ...orders]); this.persist(); }
  total(order: SampleOrder): number { return order.items.reduce((total, item) => total + item.price * item.quantity, 0) + (order.deliveryFee ?? 0) - (order.discountAmount ?? 0); }
  cancel(identifier: string): void { this.orders.update(orders => orders.map(order => order.identifier === identifier && order.status === 'preparing' ? { ...order, status: 'cancelled' } : order)); this.persist(); }
  private persist(): void {
    if (!this.activePhoneNumber || !isPlatformBrowser(this.platformIdentifier)) return;
    try { localStorage.setItem('fast-food-laziz-orders-' + this.activePhoneNumber, JSON.stringify(this.orders().filter(order => !this.sampleOrders.some(sample => sample.identifier === order.identifier)))); } catch { return; }
  }
}
