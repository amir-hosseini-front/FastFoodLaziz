import { Injectable, signal } from '@angular/core';

export interface AdminDiscount {
  identifier: number; code: string; type: 'percentage' | 'fixed'; value: number; minimum: number;
  maximum: number | null; expiry: string; limit: number | null; used: number; active: boolean;
}
export type DiscountDraft = Omit<AdminDiscount, 'identifier' | 'used'>;
export type DiscountStatus = 'active' | 'inactive' | 'expired' | 'exhausted';

@Injectable({ providedIn: 'root' })
export class AdminDiscountsService {
  readonly discounts = signal<AdminDiscount[]>([
    { identifier: 1, code: 'LAZIZ20', type: 'percentage', value: 20, minimum: 150000, maximum: 50000, expiry: '2030-12-29', limit: 100, used: 36, active: true },
    { identifier: 2, code: 'OFF50000', type: 'fixed', value: 50000, minimum: 200000, maximum: null, expiry: '2030-11-30', limit: 200, used: 58, active: true },
    { identifier: 3, code: 'FOOD15', type: 'percentage', value: 15, minimum: 100000, maximum: null, expiry: '2030-10-15', limit: 50, used: 20, active: false },
    { identifier: 4, code: 'WELCOME30', type: 'fixed', value: 30000, minimum: 0, maximum: null, expiry: '2024-12-01', limit: 120, used: 120, active: true }
  ]);

  status(discount: AdminDiscount): DiscountStatus {
    if (discount.expiry && discount.expiry < this.today()) return 'expired';
    if (!discount.active) return 'inactive';
    if (discount.limit !== null && discount.used >= discount.limit) return 'exhausted';
    return 'active';
  }

  today(): string {
    const parts = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Tehran', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date());
    const part = (type: string) => parts.find(item => item.type === type)?.value ?? '';
    return `${part('year')}-${part('month')}-${part('day')}`;
  }

  codeExists(code: string, identifier?: number): boolean {
    return this.discounts().some(discount => discount.identifier !== identifier && discount.code === code.trim().toUpperCase());
  }

  save(draft: DiscountDraft, identifier?: number): boolean {
    const code = draft.code.trim().toUpperCase();
    const existing = this.discounts().find(discount => discount.identifier === identifier);
    if (!/^[A-Z0-9_-]+$/.test(code) || this.codeExists(code, identifier) || !Number.isFinite(draft.value) || draft.value <= 0 || (draft.type === 'percentage' && draft.value > 100) || !Number.isFinite(draft.minimum) || draft.minimum < 0 || (draft.maximum !== null && (!Number.isFinite(draft.maximum) || draft.maximum < 0)) || (draft.limit !== null && (!Number.isInteger(draft.limit) || draft.limit < 1 || draft.limit < (existing?.used ?? 0)))) return false;
    const cleaned = { ...draft, code, maximum: draft.type === 'percentage' ? draft.maximum : null };
    this.discounts.update(discounts => identifier === undefined
      ? [...discounts, { ...cleaned, identifier: Math.max(0, ...discounts.map(discount => discount.identifier)) + 1, used: 0 }]
      : discounts.map(discount => discount.identifier === identifier ? { ...discount, ...cleaned } : discount));
    return true;
  }

  remove(identifier: number): void { this.discounts.update(discounts => discounts.filter(discount => discount.identifier !== identifier)); }

  quote(code: string, subtotal: number): { amount: number; error: string } {
    const discount = this.discounts().find(item => item.code === code.trim().toUpperCase());
    if (!discount) return { amount: 0, error: 'کد تخفیف پیدا نشد.' };
    if (this.status(discount) !== 'active') return { amount: 0, error: 'کد تخفیف قابل استفاده نیست.' };
    if (subtotal < discount.minimum) return { amount: 0, error: `حداقل مبلغ سفارش ${discount.minimum.toLocaleString('fa-IR')} تومان است.` };
    const amount = discount.type === 'fixed' ? discount.value : Math.floor(subtotal * discount.value / 100);
    return { amount: Math.min(subtotal, amount, discount.maximum ?? Infinity), error: '' };
  }

  consume(code: string): void {
    this.discounts.update(discounts => discounts.map(discount => discount.code === code ? { ...discount, used: discount.used + 1 } : discount));
  }
}
