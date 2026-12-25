import { TestBed } from '@angular/core/testing';
import { AdminAccountingComponent } from './admin-accounting.component';
import { formatPersianDate } from './persian-date';

describe('درآمد متفرقه', () => {
  let component: AdminAccountingComponent;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [AdminAccountingComponent] });
    component = TestBed.createComponent(AdminAccountingComponent).componentInstance;
    component.openIncomeForm();
  });

  it('درآمد امروز را جدا از فروش و در دریافت نقدی ثبت می‌کند', () => {
    component.incomeTitle = ' فروش ضایعات ';
    component.incomeAmount = 50000;
    component.incomeDate = formatPersianDate(component.today());
    component.saveIncome();
    expect(component.accounting.otherIncomes()[0].title).toBe('فروش ضایعات');
    expect(component.otherIncomeTotal()).toBe(50000);
    expect(component.cashTotal()).toBe(50000);
    expect(component.salesTotal()).toBe(0);
    expect(component.incomeFormOpen).toBeFalse();
  });

  it('تاریخ نامعتبر یا مبلغ نامعتبر را ثبت نمی‌کند', () => {
    component.incomeTitle = 'درآمد';
    component.incomeAmount = 0;
    component.incomeDate = '۱۴۰۴/۱۲/۳۰';
    component.saveIncome();
    expect(component.accounting.otherIncomes().length).toBe(0);
    expect(component.incomeFormError).not.toBe('');
  });

  it('بازه‌ها را با احتساب امروز فیلتر می‌کند و تاریخ آینده را کنار می‌گذارد', () => {
    component.today.set('2026-12-25');
    component.accounting.addExpense({ productName: 'امروز', amount: 100, date: '2026-12-25', description: '' });
    component.accounting.addExpense({ productName: 'آغاز هفته', amount: 200, date: '2026-12-19', description: '' });
    component.accounting.addExpense({ productName: 'قبل از هفته', amount: 400, date: '2026-12-18', description: '' });
    component.accounting.addExpense({ productName: 'آینده', amount: 800, date: '2026-12-26', description: '' });
    expect(component.expenseTotal()).toBe(100);
    component.period.set(7);
    expect(component.expenseTotal()).toBe(300);
    expect(component.transactions().length).toBe(2);
    component.period.set(30);
    expect(component.expenseTotal()).toBe(700);
  });
});
