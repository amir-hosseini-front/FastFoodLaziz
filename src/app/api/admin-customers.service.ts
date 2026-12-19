import { Injectable, computed, inject, signal } from '@angular/core';
import { AdminNewOrderService } from './admin-new-order.service';

export interface AdminCustomer {
  identifier: number; name: string; phone: string; address: string; note: string;
  sampleOrderCount: number; sampleTotal: number; sampleLastOrder: string;
}
export type CustomerDraft = Pick<AdminCustomer, 'name' | 'phone' | 'address' | 'note'>;
export interface CustomerSummary extends AdminCustomer { orderCount: number; total: number; lastOrder: string; }

export function normalizeCustomerPhone(phone: string): string {
  const persianDigits = '۰۱۲۳۴۵۶۷۸۹';
  const arabicDigits = '٠١٢٣٤٥٦٧٨٩';
  return Array.from(phone).map(character => {
    const persianIndex = persianDigits.indexOf(character);
    if (persianIndex !== -1) return String(persianIndex);
    const arabicIndex = arabicDigits.indexOf(character);
    return arabicIndex !== -1 ? String(arabicIndex) : character;
  }).join('').replace(/[\s()-]/g, '');
}

@Injectable({ providedIn: 'root' })
export class AdminCustomersService {
  private readonly orderService = inject(AdminNewOrderService);
  readonly customers = signal<AdminCustomer[]>([
    { identifier: 1, name: 'علی رضایی', phone: '09123456789', address: 'تهران، خیابان شهید بهشتی', note: 'مشتری ثابت', sampleOrderCount: 12, sampleTotal: 2870000, sampleLastOrder: '۱۴۰۳/۱۰/۱۸' },
    { identifier: 2, name: 'مریم حسینی', phone: '09358765432', address: 'تهران، خیابان آزادی', note: '', sampleOrderCount: 8, sampleTotal: 1920000, sampleLastOrder: '۱۴۰۳/۱۰/۱۷' },
    { identifier: 3, name: 'سینا محمدی', phone: '09199887765', address: 'تهران، خیابان ولیعصر', note: '', sampleOrderCount: 5, sampleTotal: 1340000, sampleLastOrder: '۱۴۰۳/۱۰/۱۶' },
    { identifier: 4, name: 'فاطمه کریمی', phone: '09362143987', address: 'تهران، خیابان انقلاب', note: '', sampleOrderCount: 15, sampleTotal: 3650000, sampleLastOrder: '۱۴۰۳/۱۰/۱۸' }
  ]);
  readonly summaries = computed<CustomerSummary[]>(() => this.customers().map(customer => {
    const orders = this.orderService.orders().filter(order => normalizeCustomerPhone(order.details.phone) === normalizeCustomerPhone(customer.phone));
    const lastOrder = orders.at(-1);
    return { ...customer, orderCount: customer.sampleOrderCount + orders.length, total: customer.sampleTotal + orders.reduce((sum, order) => sum + order.total, 0), lastOrder: lastOrder ? new Date(lastOrder.createdAt).toLocaleDateString('fa-IR', { timeZone: 'Asia/Tehran' }) : customer.sampleLastOrder };
  }));

  phoneExists(phone: string, identifier?: number): boolean {
    return this.customers().some(customer => customer.identifier !== identifier && normalizeCustomerPhone(customer.phone) === normalizeCustomerPhone(phone));
  }

  save(draft: CustomerDraft, identifier?: number): boolean {
    const phone = normalizeCustomerPhone(draft.phone);
    if (!draft.name.trim() || !draft.address.trim() || !/^\+?\d{7,15}$/.test(phone) || this.phoneExists(phone, identifier)) return false;
    const cleaned = { name: draft.name.trim(), phone, address: draft.address.trim(), note: draft.note.trim() };
    this.customers.update(customers => identifier === undefined
      ? [...customers, { ...cleaned, identifier: Math.max(0, ...customers.map(customer => customer.identifier)) + 1, sampleOrderCount: 0, sampleTotal: 0, sampleLastOrder: '—' }]
      : customers.map(customer => customer.identifier === identifier ? { ...customer, ...cleaned } : customer));
    return true;
  }

  remove(identifier: number): void { this.customers.update(customers => customers.filter(customer => customer.identifier !== identifier)); }
}
