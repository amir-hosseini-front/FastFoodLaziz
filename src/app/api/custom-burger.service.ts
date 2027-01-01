import { Injectable, signal } from '@angular/core';

export interface CustomBurgerIngredient {
  identifier: string;
  title: string;
  image: string;
  price: number;
  minimum: number;
  maximum: number;
  active: boolean;
  unitAmount: number;
  unitLabel: string;
}

@Injectable({ providedIn: 'root' })
export class CustomBurgerService {
  private readonly ingredientState = signal<CustomBurgerIngredient[]>([
    { identifier: 'bun', title: 'نان', image: '🍞', price: 45000, minimum: 1, maximum: 1, active: true, unitAmount: 1, unitLabel: 'عدد' },
    { identifier: 'patty', title: 'گوشت برگر', image: '🥩', price: 150000, minimum: 1, maximum: 9, active: true, unitAmount: 1, unitLabel: 'عدد' },
    { identifier: 'cheese', title: 'پنیر گودا', image: '🧀', price: 30000, minimum: 0, maximum: 9, active: true, unitAmount: 1, unitLabel: 'عدد' },
    { identifier: 'lettuce', title: 'کاهو', image: '🥬', price: 12000, minimum: 0, maximum: 9, active: true, unitAmount: 20, unitLabel: 'گرم' },
    { identifier: 'tomato', title: 'گوجه', image: '🍅', price: 12000, minimum: 0, maximum: 9, active: true, unitAmount: 30, unitLabel: 'گرم' },
    { identifier: 'pickle', title: 'خیارشور', image: '🥒', price: 15000, minimum: 0, maximum: 9, active: true, unitAmount: 20, unitLabel: 'گرم' }
  ]);
  readonly ingredients = this.ingredientState.asReadonly();

  updateIngredient(identifier: string, price: number, active: boolean, unitAmount: number): boolean {
    const ingredient = this.ingredientState().find(item => item.identifier === identifier);
    if (!ingredient || !Number.isSafeInteger(price) || price < 0 || !Number.isSafeInteger(unitAmount) || unitAmount < 1 || (ingredient.minimum > 0 && !active) || (ingredient.unitLabel === 'عدد' && unitAmount !== 1)) return false;
    this.ingredientState.update(ingredients => ingredients.map(item => item.identifier === identifier ? { ...item, price, active, unitAmount } : item));
    return true;
  }
}
