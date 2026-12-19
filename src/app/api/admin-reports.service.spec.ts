import { TestBed } from '@angular/core/testing';
import { AdminNewOrderService } from './admin-new-order.service';
import { AdminReportsService } from './admin-reports.service';

describe('AdminReportsService', () => {
  let reports: AdminReportsService;
  let orders: AdminNewOrderService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    reports = TestBed.inject(AdminReportsService);
    orders = TestBed.inject(AdminNewOrderService);
  });

  it('keeps summary, daily totals and delivery counts consistent', () => {
    const report = reports.report(7, 'all', 'all');
    expect(report.daily.length).toBe(7);
    expect(report.daily.reduce((total, day) => total + day.sales, 0)).toBe(report.sales);
    expect(report.daily.reduce((total, day) => total + day.count, 0)).toBe(report.count);
    expect(report.deliveries.reduce((total, item) => total + item.count, 0)).toBe(report.count);
    expect(report.products.reduce((total, product) => total + product.revenue, 0)).toBe(report.sales + report.discount);
  });

  it('adds manual orders and applies source and delivery filters', () => {
    const before = reports.report(7, 'manual', 'delivery');
    const onlineBefore = reports.report(7, 'online', 'all');
    orders.add({ identifier: 99, title: 'محصول آزمایشی', categoryIdentifier: 1, price: 100000, description: '', active: true, image: '', selectionGroupIdentifiers: [] }, []);
    orders.submit({ customer: 'مشتری', phone: '09123456789', address: 'تهران', orderType: 'delivery' }, 90000, { code: 'TEST', amount: 10000 });
    const after = reports.report(7, 'manual', 'delivery');
    expect(after.count).toBe(before.count + 1);
    expect(after.sales).toBe(before.sales + 90000);
    expect(after.discount).toBe(before.discount + 10000);
    expect(reports.report(7, 'online', 'all').sales).toBe(onlineBefore.sales);
  });

  it('includes the correct number of days in each period', () => {
    expect(reports.report(14, 'all', 'all').daily.length).toBe(14);
    expect(reports.report(30, 'all', 'all').daily.length).toBe(30);
  });
});
