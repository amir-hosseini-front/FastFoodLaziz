import { Injectable, signal } from '@angular/core';

export interface AccountingExpense {
  productName: string;
  amount: number;
  date: string;
  description: string;
}

export type AccountingPaymentMethod = 'cash' | 'card' | 'online';
export interface AccountingOtherIncome {
  title: string;
  amount: number;
  date: string;
  paymentMethod: AccountingPaymentMethod;
  description: string;
}
export interface AccountingSale {
  orderIdentifier: string;
  source: 'manual' | 'online';
  amount: number;
  paymentMethod: AccountingPaymentMethod;
  paidAt: number;
  ingredientCost?: number | null;
}

@Injectable({ providedIn: 'root' })
export class AdminAccountingService {
  readonly expenses = signal<readonly AccountingExpense[]>([]);
  readonly sales = signal<readonly AccountingSale[]>([]);
  readonly otherIncomes = signal<readonly AccountingOtherIncome[]>([]);

  addOtherIncome(income: AccountingOtherIncome): void {
    this.otherIncomes.update(incomes => [income, ...incomes]);
  }

  recordPayment(sale: AccountingSale): void {
    this.sales.update(sales => sales.some(existing => existing.source === sale.source && existing.orderIdentifier === sale.orderIdentifier) ? sales : [sale, ...sales]);
  }

  addExpense(expense: AccountingExpense): void {
    this.expenses.update(expenses => [expense, ...expenses]);
  }

}
