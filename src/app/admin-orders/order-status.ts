import { KitchenOrderStatus } from '../api/admin-kitchen.service';

export const orderStatuses: { value: KitchenOrderStatus; title: string }[] = [
  { value: 'new', title: 'جدید' },
  { value: 'preparing', title: 'در حال آماده‌سازی' },
  { value: 'ready', title: 'آماده' },
  { value: 'delivered', title: 'تحویل‌شده' }
];

export function orderStatusTitle(status: KitchenOrderStatus): string {
  return orderStatuses.find(item => item.value === status)?.title ?? status;
}
