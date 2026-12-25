import { Injectable, computed, inject } from '@angular/core';
import { AdminKitchenService, KitchenOrderStatus } from './admin-kitchen.service';
import { AdminNewOrderService } from './admin-new-order.service';
import { AccountingPaymentMethod } from './admin-accounting.service';

export interface ManagedOrderItem { title: string; quantity: number; description: string; unitPrice: number | null; }
export interface ManagedOrder {
  identifier: string; number: string; customer: string; phone: string; address: string;
  source: string; delivery: string; time: string; total: number | null; status: KitchenOrderStatus; items: ManagedOrderItem[]; manualIdentifier?: number; paymentMethod?: AccountingPaymentMethod | null;
}

@Injectable({ providedIn: 'root' })
export class AdminOrdersService {
  readonly kitchen = inject(AdminKitchenService);
  private readonly newOrderService = inject(AdminNewOrderService);
  readonly orders = computed<ManagedOrder[]>(() => this.kitchen.orders().map(order => {
    const createdOrder = this.newOrderService.orders().find(entry => `order-${entry.identifier}` === order.identifier);
    if (createdOrder) return {
      identifier: order.identifier, number: order.number, status: order.status, customer: createdOrder.details.customer,
      phone: createdOrder.details.phone, address: createdOrder.details.address, source: 'ثبت دستی', delivery: order.orderType,
      time: 'تازه ثبت‌شده', total: createdOrder.total, manualIdentifier: createdOrder.identifier, paymentMethod: createdOrder.paymentMethod,
      items: createdOrder.items.map(item => ({ title: item.product.title, quantity: item.quantity, description: item.selections.map(selection => selection.option).join('، '), unitPrice: this.newOrderService.unitPrice(item) }))
    };
    return { identifier: order.identifier, number: order.number, status: order.status, customer: 'مشتری نمونه', phone: '—', address: '', source: 'نمونه', delivery: order.orderType, time: '—', total: null, items: order.items.map(item => ({ ...item, unitPrice: null })) };
  }));
}
