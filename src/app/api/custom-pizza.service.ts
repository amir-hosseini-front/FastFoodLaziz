import { Injectable, signal } from '@angular/core';

export interface CustomPizzaIngredient {
  identifier: string;
  title: string;
  price: number;
  minimum: number;
  active: boolean;
  unitAmount: number;
  unitLabel: string;
}

@Injectable({ providedIn: 'root' })
export class CustomPizzaService {
  private readonly ingredientState = signal<CustomPizzaIngredient[]>([
    { identifier: 'dough', title: 'خمیر', price: 185000, minimum: 1, active: true, unitAmount: 1, unitLabel: 'عدد' },
    { identifier: 'cheese', title: 'پنیر', price: 33000, minimum: 0, active: true, unitAmount: 50, unitLabel: 'گرم' },
    { identifier: 'mushroom', title: 'قارچ', price: 22000, minimum: 0, active: true, unitAmount: 30, unitLabel: 'گرم' },
    { identifier: 'pepper', title: 'فلفل', price: 18000, minimum: 0, active: true, unitAmount: 20, unitLabel: 'گرم' },
    { identifier: 'olive', title: 'زیتون', price: 21000, minimum: 0, active: true, unitAmount: 20, unitLabel: 'گرم' },
    { identifier: 'pepperoni', title: 'پپرونی', price: 70000, minimum: 0, active: true, unitAmount: 50, unitLabel: 'گرم' }
  ]);
  readonly ingredients = this.ingredientState.asReadonly();

  updateIngredient(identifier: string, price: number, active: boolean, unitAmount?: number): boolean {
    const ingredient = this.ingredientState().find(item => item.identifier === identifier);
    if (!ingredient || !Number.isSafeInteger(price) || price < 0 || (ingredient.minimum > 0 && !active) || (unitAmount !== undefined && (!Number.isSafeInteger(unitAmount) || unitAmount < 1 || (identifier === 'dough' && unitAmount !== 1)))) return false;
    this.ingredientState.update(ingredients => ingredients.map(item => item.identifier === identifier ? { ...item, price, active, unitAmount: unitAmount ?? item.unitAmount } : item));
    return true;
  }
}
