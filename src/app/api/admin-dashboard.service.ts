import { Injectable } from '@angular/core';

export interface AdminOrder {
  identifier: string;
  time: string;
  customer: string;
  amount: string;
  status: 'delivered' | 'preparing' | 'shipping' | 'cancelled';
  statusTitle: string;
}

@Injectable({ providedIn: 'root' })
export class AdminDashboardService {
  readonly statistics = [
    { title: 'فروش امروز', value: '۲۸,۴۰۰,۰۰۰', unit: 'تومان', change: '۱۲٪', icon: 'database', tone: 'peach' },
    { title: 'سفارش‌ها', value: '۸۷', unit: '', change: '۸٪', icon: 'clipboard', tone: 'pink' },
    { title: 'سفارش‌های فعال', value: '۱۲', unit: '', change: '', icon: 'cloche', tone: 'green' },
    { title: 'میانگین سفارش', value: '۳۲۶,۰۰۰', unit: 'تومان', change: '۵٪', icon: 'chart', tone: 'rose' }
  ];
  readonly popularFoods = [
    { title: 'چلو کباب کوبیده', orders: '۴۸', image: 'food-burger.png' },
    { title: 'چلو جوجه کباب', orders: '۳۷', image: 'food-burger.png' },
    { title: 'قیمه ایرانی', orders: '۲۹', image: 'food-salad.jpg' }
  ];
  readonly orders: AdminOrder[] = [
    { identifier: '۲۸۴۷', time: '۱۰:۱۸', customer: 'علی مرادی', amount: '۴۵۰,۰۰۰', status: 'delivered', statusTitle: 'تحویل شد' },
    { identifier: '۲۸۴۶', time: '۰۹:۵۶', customer: 'سارا الهیاری', amount: '۳۲۰,۰۰۰', status: 'preparing', statusTitle: 'در حال آماده‌سازی' },
    { identifier: '۲۸۴۵', time: '۰۹:۳۹', customer: 'مهدی رستمی', amount: '۵۸۰,۰۰۰', status: 'shipping', statusTitle: 'در حال ارسال' },
    { identifier: '۲۸۴۴', time: '۰۹:۲۱', customer: 'نرگس حسینی', amount: '۲۹۰,۰۰۰', status: 'delivered', statusTitle: 'تحویل شد' },
    { identifier: '۲۸۴۳', time: '۰۹:۰۵', customer: 'رضا کریمی', amount: '۳۷۰,۰۰۰', status: 'cancelled', statusTitle: 'لغو شده' }
  ];
}
