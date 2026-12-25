import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AccountingPaymentMethod, AdminAccountingService } from '../api/admin-accounting.service';
import { AdminIconsComponent } from '../admin-dashboard/admin-icons/admin-icons.component';
import { AdminMobileHeaderComponent } from '../admin-dashboard/admin-mobile-header/admin-mobile-header.component';
import { AdminSidebarComponent } from '../admin-dashboard/admin-sidebar/admin-sidebar.component';
import { formatPersianDate, parsePersianDate } from './persian-date';
import { IngredientManagementComponent } from './ingredient-management/ingredient-management.component';
import { AdminIngredientsService } from '../api/admin-ingredients.service';
import { AdminProductsService } from '../api/admin-products.service';

type AccountingSection = 'overview' | 'ingredients' | 'purchases' | 'recipes' | 'profit';

@Component({
  selector: 'app-admin-accounting',
  imports: [FormsModule, AdminIconsComponent, AdminMobileHeaderComponent, AdminSidebarComponent, IngredientManagementComponent],
  templateUrl: './admin-accounting.component.html',
  styleUrl: './admin-accounting.component.css'
})
export class AdminAccountingComponent {
  readonly accounting = inject(AdminAccountingService);
  readonly ingredients = inject(AdminIngredientsService);
  readonly products = inject(AdminProductsService);
  readonly activeSection = signal<AccountingSection>('overview');
  readonly period = signal(1);
  readonly sections: { value: AccountingSection; label: string }[] = [
    { value: 'overview', label: 'نمای کلی' },
    { value: 'ingredients', label: 'مواد اولیه' },
    { value: 'purchases', label: 'خرید مواد' },
    { value: 'recipes', label: 'دستور تهیه' },
    { value: 'profit', label: 'گزارش سود' }
  ];
  readonly today = signal(this.localDate());
  readonly rangeStart = computed(() => {
    const [year, month, day] = this.today().split('-').map(Number);
    const start = new Date(year, month - 1, day);
    start.setDate(start.getDate() - this.period() + 1);
    return this.localDate(start);
  });
  readonly periodExpenses = computed(() => this.accounting.expenses().filter(expense => this.withinPeriod(expense.date)));
  readonly expenseTotal = computed(() => this.periodExpenses().reduce((total, expense) => total + expense.amount, 0));
  readonly periodSales = computed(() => this.accounting.sales().filter(sale => this.withinPeriod(this.localDate(new Date(sale.paidAt)))));
  readonly salesTotal = computed(() => this.periodSales().reduce((total, sale) => total + sale.amount, 0));
  readonly periodOtherIncomes = computed(() => this.accounting.otherIncomes().filter(income => this.withinPeriod(income.date)));
  readonly otherIncomeTotal = computed(() => this.periodOtherIncomes().reduce((total, income) => total + income.amount, 0));
  readonly cashTotal = computed(() => this.paymentTotal('cash'));
  readonly transactions = computed(() => [
    ...this.periodSales().map(sale => ({ date: this.localDate(new Date(sale.paidAt)), time: this.formatTime(sale.paidAt), title: 'فروش سفارش ' + sale.orderIdentifier, type: 'فروش', amount: sale.amount, payment: this.paymentLabel(sale.paymentMethod) })),
    ...this.periodExpenses().map(expense => ({ date: expense.date, time: '', title: expense.productName, type: 'هزینه', amount: -expense.amount, payment: '—' })),
    ...this.periodOtherIncomes().map(income => ({ date: income.date, time: '', title: income.title, type: 'درآمد', amount: income.amount, payment: this.paymentLabel(income.paymentMethod) }))
  ].sort((first, second) => second.date.localeCompare(first.date) || second.time.localeCompare(first.time)));
  readonly knownProfit = computed(() => this.periodSales().filter(sale => sale.ingredientCost != null).reduce((total, sale) => total + sale.amount - sale.ingredientCost!, 0));
  readonly unknownProfitCount = computed(() => this.periodSales().filter(sale => sale.ingredientCost == null).length);
  menuOpen = false;
  expenseFormOpen = false;
  incomeFormOpen = false;
  productName = '';
  amount: number | null = null;
  expenseDate = formatPersianDate(this.today());
  readonly formatPersianDate = formatPersianDate;
  description = '';
  formError = '';
  incomeTitle = '';
  incomeAmount: number | null = null;
  incomeDate = formatPersianDate(this.today());
  incomePaymentMethod: AccountingPaymentMethod = 'cash';
  incomeDescription = '';
  incomeFormError = '';

  setPeriod(days: number): void {
    this.today.set(this.localDate());
    this.period.set(Number(days));
  }

  withinPeriod(date: string): boolean {
    return date >= this.rangeStart() && date <= this.today();
  }

  openIncomeForm(): void {
    this.today.set(this.localDate());
    this.incomeTitle = '';
    this.incomeAmount = null;
    this.incomeDate = formatPersianDate(this.today());
    this.incomePaymentMethod = 'cash';
    this.incomeDescription = '';
    this.incomeFormError = '';
    this.incomeFormOpen = true;
  }

  saveIncome(): void {
    const title = this.incomeTitle.trim();
    const date = parsePersianDate(this.incomeDate);
    if (!title || !date || this.incomeAmount === null || !Number.isSafeInteger(this.incomeAmount) || this.incomeAmount <= 0 || !['cash', 'card', 'online'].includes(this.incomePaymentMethod)) {
      this.incomeFormError = 'عنوان، تاریخ، روش دریافت و مبلغ صحیح بیشتر از صفر را وارد کنید.';
      return;
    }
    this.accounting.addOtherIncome({ title, amount: this.incomeAmount, date, paymentMethod: this.incomePaymentMethod, description: this.incomeDescription.trim() });
    this.incomeFormOpen = false;
  }

  openExpenseForm(): void {
    this.today.set(this.localDate());
    this.productName = '';
    this.amount = null;
    this.expenseDate = formatPersianDate(this.today());
    this.description = '';
    this.formError = '';
    this.expenseFormOpen = true;
  }

  saveExpense(): void {
    const productName = this.productName.trim();
    const expenseDate = parsePersianDate(this.expenseDate);
    if (!productName || !expenseDate || this.amount === null || !Number.isSafeInteger(this.amount) || this.amount <= 0) {
      this.formError = 'عنوان هزینه، تاریخ و مبلغ صحیح بیشتر از صفر را وارد کنید.';
      return;
    }
    this.accounting.addExpense({ productName, amount: this.amount, date: expenseDate, description: this.description.trim() });
    this.expenseFormOpen = false;
  }

  formatAmount(amount: number): string {
    return new Intl.NumberFormat('fa-IR').format(amount);
  }

  paymentLabel(method: string): string {
    return method === 'cash' ? 'نقدی' : method === 'card' ? 'کارت‌خوان' : 'آنلاین';
  }

  paymentTotal(method: AccountingPaymentMethod): number {
    return this.periodSales().filter(sale => sale.paymentMethod === method).reduce((total, sale) => total + sale.amount, 0)
      + this.periodOtherIncomes().filter(income => income.paymentMethod === method).reduce((total, income) => total + income.amount, 0);
  }

  paymentPercent(method: AccountingPaymentMethod): number {
    const total = this.salesTotal() + this.otherIncomeTotal();
    return total ? this.paymentTotal(method) / total * 100 : 0;
  }

  paymentChart(): string {
    if (!this.salesTotal() && !this.otherIncomeTotal()) return '#f2eeeb';
    const cash = this.paymentPercent('cash');
    const card = cash + this.paymentPercent('card');
    return `conic-gradient(#ef7717 0% ${cash}%, #ffb476 ${cash}% ${card}%, #ffe0c0 ${card}% 100%)`;
  }

  formatTime(timestamp: number): string {
    return new Intl.DateTimeFormat('fa-IR', { hour: '2-digit', minute: '2-digit' }).format(timestamp);
  }

  formatSaleDate(timestamp: number): string {
    return formatPersianDate(this.localDate(new Date(timestamp)));
  }

  private localDate(date = new Date()): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }
}
