import { Injectable, signal } from '@angular/core';

export interface RestaurantSettings { open: boolean; name: string; phone: string; address: string; description: string; logo: string; }
export interface OrderSettings { dineIn: boolean; takeaway: boolean; delivery: boolean; deliveryFee: number; minimumOrder: number; preparationMinutes: number; }
export interface WorkingDay { day: string; open: boolean; start: string; end: string; }
export type StaffRole = 'manager' | 'cashier' | 'chef';
export interface StaffMember { identifier: number; name: string; phone: string; role: StaffRole; active: boolean; }

@Injectable({ providedIn: 'root' })
export class AdminSettingsService {
  readonly restaurant = signal<RestaurantSettings>({ open: true, name: 'فست‌فود لذیذ', phone: '۰۲۱-۴۴۵۵۶۷۸۸', address: 'تهران، خیابان سهروردی شمالی، بعد از میدان قندی، پلاک ۱۲۶', description: 'فست‌فود لذیذ، با انواع برگر، پیتزا و ساندویچ‌های خوش‌طعم و تازه.', logo: '/logo-mark.svg' });
  readonly orders = signal<OrderSettings>({ dineIn: true, takeaway: true, delivery: true, deliveryFee: 40000, minimumOrder: 120000, preparationMinutes: 25 });
  readonly hours = signal<WorkingDay[]>(['شنبه', 'یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه', 'جمعه'].map(day => ({ day, open: day !== 'جمعه', start: '11:00', end: '23:00' })));
  readonly staff = signal<StaffMember[]>([
    { identifier: 1, name: 'علی مرادی', phone: '09123456789', role: 'manager', active: true },
    { identifier: 2, name: 'مریم حسینی', phone: '09129876543', role: 'cashier', active: true },
    { identifier: 3, name: 'رضا کیانی', phone: '09351123456', role: 'chef', active: true },
    { identifier: 4, name: 'سارا نادری', phone: '09137654321', role: 'chef', active: false }
  ]);

  saveRestaurant(settings: RestaurantSettings): void { this.restaurant.set({ ...settings }); }
  saveOrders(settings: OrderSettings): void { this.orders.set({ ...settings }); }
  saveHours(hours: WorkingDay[]): void { this.hours.set(hours.map(day => ({ ...day }))); }
  saveStaff(member: StaffMember): boolean {
    const normalizedPhone = member.phone.replace(/[۰-۹]/g, digit => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(digit))).replace(/[٠-٩]/g, digit => String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit))).replace(/[\s-]/g, '');
    if (!member.name.trim() || !/^09\d{9}$/.test(normalizedPhone) || this.staff().some(existing => existing.identifier !== member.identifier && existing.phone === normalizedPhone)) return false;
    const saved = { ...member, name: member.name.trim(), phone: normalizedPhone, identifier: member.identifier || Math.max(0, ...this.staff().map(existing => existing.identifier)) + 1 };
    this.staff.update(members => member.identifier ? members.map(existing => existing.identifier === member.identifier ? saved : existing) : [...members, saved]);
    return true;
  }
  removeStaff(identifier: number): void { this.staff.update(members => members.filter(member => member.identifier !== identifier)); }
}
