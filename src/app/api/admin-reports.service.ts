import { Injectable, inject } from '@angular/core';
import { AdminNewOrderService } from './admin-new-order.service';

export type ReportSource = 'online' | 'manual';
export type ReportDelivery = 'delivery' | 'takeaway' | 'dine-in';
export interface ReportProduct { title: string; quantity: number; revenue: number; image: string; }
export interface ReportRecord { date: string; source: ReportSource; delivery: ReportDelivery; count: number; sales: number; discount: number; products: ReportProduct[]; }
export interface ReportDay { date: string; count: number; sales: number; discount: number; }
export interface SalesReport { count: number; sales: number; discount: number; average: number; daily: ReportDay[]; products: ReportProduct[]; deliveries: { delivery: ReportDelivery; count: number; percent: number }[]; }

@Injectable({ providedIn: 'root' })
export class AdminReportsService {
  private readonly orders = inject(AdminNewOrderService);
  private readonly sampleProducts = [
    { title: 'برگر کلاسیک', price: 219000, image: 'food-burger.png' },
    { title: 'پیتزا پپرونی', price: 225000, image: '' },
    { title: 'برگر ویژه لذیذ', price: 200000, image: 'food-burger.png' }
  ];

  dateKey(timestamp: number): string {
    const parts = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Tehran', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date(timestamp));
    const part = (type: string) => parts.find(item => item.type === type)?.value ?? '';
    return `${part('year')}-${part('month')}-${part('day')}`;
  }

  shiftDate(date: string, days: number): string {
    const shifted = new Date(`${date}T00:00:00Z`);
    shifted.setUTCDate(shifted.getUTCDate() + days);
    return shifted.toISOString().slice(0, 10);
  }

  sampleRecords(today: string): ReportRecord[] {
    return Array.from({ length: 30 }, (_, dayIndex) => this.sampleProducts.map((product, productIndex) => {
      const quantity = 7 + ((dayIndex * 3 + productIndex * 5) % 12);
      const discount = quantity * (productIndex + 1) * 2500;
      return { date: this.shiftDate(today, -dayIndex), source: (productIndex === 1 ? 'manual' : 'online') as ReportSource,
        delivery: (productIndex === 0 ? 'delivery' : productIndex === 1 ? 'takeaway' : 'dine-in') as ReportDelivery,
        count: quantity, sales: quantity * product.price - discount, discount,
        products: [{ title: product.title, quantity, revenue: quantity * product.price, image: product.image }] };
    })).flat();
  }

  report(days: number, source: string, delivery: string): SalesReport {
    const today = this.dateKey(Date.now());
    const start = this.shiftDate(today, 1 - days);
    const createdRecords: ReportRecord[] = this.orders.orders().map(order => ({
      date: this.dateKey(order.createdAt), source: 'manual', delivery: order.details.orderType, count: 1,
      sales: order.total, discount: order.discount?.amount ?? 0,
      products: order.items.map(item => ({ title: item.product.title, quantity: item.quantity, revenue: this.orders.unitPrice(item) * item.quantity, image: item.product.image }))
    }));
    const records = [...this.sampleRecords(today), ...createdRecords].filter(record => record.date >= start && record.date <= today && (source === 'all' || record.source === source) && (delivery === 'all' || record.delivery === delivery));
    const daily: ReportDay[] = Array.from({ length: days }, (_, dayIndex) => ({ date: this.shiftDate(start, dayIndex), count: 0, sales: 0, discount: 0 }));
    const products = new Map<string, ReportProduct>();
    const deliveryCounts: Record<ReportDelivery, number> = { delivery: 0, takeaway: 0, 'dine-in': 0 };
    for (const record of records) {
      const day = daily.find(entry => entry.date === record.date);
      if (day) { day.count += record.count; day.sales += record.sales; day.discount += record.discount; }
      deliveryCounts[record.delivery] += record.count;
      for (const product of record.products) {
        const current = products.get(product.title);
        if (current) { current.quantity += product.quantity; current.revenue += product.revenue; }
        else products.set(product.title, { ...product });
      }
    }
    const count = records.reduce((total, record) => total + record.count, 0);
    const sales = records.reduce((total, record) => total + record.sales, 0);
    const discount = records.reduce((total, record) => total + record.discount, 0);
    const deliveries = (['delivery', 'takeaway', 'dine-in'] as ReportDelivery[]).map(method => ({ delivery: method, count: deliveryCounts[method], percent: count ? Math.round(deliveryCounts[method] * 100 / count) : 0 }));
    return { count, sales, discount, average: count ? Math.round(sales / count) : 0, daily, products: [...products.values()].sort((first, second) => second.quantity - first.quantity).slice(0, 5), deliveries };
  }
}
