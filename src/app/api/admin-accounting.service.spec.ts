import { TestBed } from '@angular/core/testing';
import { AdminAccountingService } from './admin-accounting.service';
import { AdminNewOrderService } from './admin-new-order.service';

describe('ثبت پرداخت در حسابداری', () => {
  let accounting: AdminAccountingService;
  let orders: AdminNewOrderService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    accounting = TestBed.inject(AdminAccountingService);
    orders = TestBed.inject(AdminNewOrderService);
  });

  it('ثبت سفارش پرداخت‌نشده را فروش محسوب نمی‌کند و پرداخت بعدی را فقط یک بار ثبت می‌کند', () => {
    orders.submit({ orderType: 'takeaway', customer: 'مشتری', phone: '۱', address: '' }, 120000);
    expect(accounting.sales().length).toBe(0);
    orders.recordPayment(1, 'cash');
    orders.recordPayment(1, 'card');
    expect(accounting.sales().length).toBe(1);
    expect(accounting.sales()[0].amount).toBe(120000);
    expect(accounting.sales()[0].paymentMethod).toBe('cash');
  });

  it('پرداخت همزمان با ثبت سفارش را با مبلغ نهایی ثبت می‌کند', () => {
    orders.submit({ orderType: 'takeaway', customer: 'مشتری', phone: '۱', address: '' }, 90000, { code: 'TEST', amount: 10000 }, 'card');
    expect(accounting.sales()[0].amount).toBe(90000);
    expect(accounting.sales()[0].paymentMethod).toBe('card');
  });
});
