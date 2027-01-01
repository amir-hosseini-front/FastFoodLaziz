import { Injectable, computed, inject, signal } from '@angular/core';
import { AdminProduct } from './admin-products.service';
import { AccountingPaymentMethod, AdminAccountingService } from './admin-accounting.service';
import { AdminIngredientsService } from './admin-ingredients.service';

export interface OrderSelection { group: string; option: string; price: number; groupIdentifier?: number; }
export interface AdminOrderItem { identifier: number; product: AdminProduct; selections: OrderSelection[]; quantity: number; }
export interface AdminOrderDetails { orderType: 'dine-in' | 'takeaway' | 'delivery'; customer: string; phone: string; address: string; }
export interface MockAdminOrder { identifier: number; details: AdminOrderDetails; items: AdminOrderItem[]; total: number; createdAt: number; discount: { code: string; amount: number } | null; paymentMethod?: AccountingPaymentMethod | null; }

@Injectable({ providedIn: 'root' })
export class AdminNewOrderService {
  private readonly accounting = inject(AdminAccountingService);
  private readonly ingredients = inject(AdminIngredientsService);
  readonly items = signal<AdminOrderItem[]>([]);
  readonly appliedDiscountCode = signal('');
  readonly orders = signal<MockAdminOrder[]>([]);
  readonly count = computed(() => this.items().reduce((total, item) => total + item.quantity, 0));
  readonly subtotal = computed(() => this.items().reduce((total, item) => total + this.unitPrice(item) * item.quantity, 0));
  private nextItemIdentifier = 1;

  unitPrice(item: AdminOrderItem): number {
    return item.product.price + item.selections.reduce((total, selection) => total + selection.price, 0);
  }

  add(product: AdminProduct, selections: OrderSelection[]): void {
    const selectedKey = JSON.stringify(selections);
    const existing = this.items().find(item => item.product.identifier === product.identifier && JSON.stringify(item.selections) === selectedKey && item.product.price === product.price);
    if (existing) {
      this.changeQuantity(existing.identifier, 1);
      return;
    }
    const identifier = this.nextItemIdentifier++;
    this.items.update(items => [...items, { identifier, product: { ...product, selectionGroupIdentifiers: [...product.selectionGroupIdentifiers] }, selections: selections.map(selection => ({ ...selection })), quantity: 1 }]);
  }

  changeQuantity(identifier: number, change: number): void {
    this.items.update(items => items.map(item => item.identifier === identifier ? { ...item, quantity: item.quantity + change } : item).filter(item => item.quantity > 0));
  }

  remove(identifier: number): void { this.items.update(items => items.filter(item => item.identifier !== identifier)); }

  recordPayment(identifier: number, paymentMethod: 'cash' | 'card'): void {
    const order = this.orders().find(entry => entry.identifier === identifier);
    if (!order || order.paymentMethod) return;
    this.orders.update(orders => orders.map(entry => entry.identifier === identifier ? { ...entry, paymentMethod } : entry));
    const ingredientCost = this.ingredients.consumeForSale(order.items.map(item => ({ productIdentifier: item.product.identifier, quantity: item.quantity, selections: item.selections })));
    this.accounting.recordPayment({ orderIdentifier: String(identifier), source: 'manual', amount: order.total, paymentMethod, paidAt: Date.now(), ingredientCost });
  }

  submit(details: AdminOrderDetails, total: number, discount: { code: string; amount: number } | null = null, paymentMethod: AccountingPaymentMethod | null = null): void {
    const identifier = this.orders().length + 1;
    const createdAt = Date.now();
    this.orders.update(orders => [...orders, { identifier, details: { ...details }, items: this.items().map(item => ({ ...item, selections: item.selections.map(selection => ({ ...selection })) })), total, createdAt, discount, paymentMethod }]);
    if (paymentMethod) {
      const ingredientCost = this.ingredients.consumeForSale(this.items().map(item => ({ productIdentifier: item.product.identifier, quantity: item.quantity, selections: item.selections })));
      this.accounting.recordPayment({ orderIdentifier: String(identifier), source: 'manual', amount: total, paymentMethod, paidAt: createdAt, ingredientCost });
    }
    this.items.set([]);
    this.appliedDiscountCode.set('');
  }
}
