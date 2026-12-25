import { TestBed } from '@angular/core/testing';
import { AdminAccountingService } from './admin-accounting.service';
import { AdminIngredientsService } from './admin-ingredients.service';
import { AdminNewOrderService } from './admin-new-order.service';

describe('مواد اولیه و بهای تمام‌شده', () => {
  let ingredients: AdminIngredientsService;
  let accounting: AdminAccountingService;
  let orders: AdminNewOrderService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    ingredients = TestBed.inject(AdminIngredientsService);
    accounting = TestBed.inject(AdminAccountingService);
    orders = TestBed.inject(AdminNewOrderService);
    ingredients.ingredients.set([]);
    ingredients.purchases.set([]);
    ingredients.recipes.set([]);
    accounting.expenses.set([]);
    ingredients.addIngredient('پنیر', 'gram');
    ingredients.addIngredient('نان', 'piece');
  });

  it('برای تمام محصولات نمونه دستور تهیه و قیمت مواد دارد', () => {
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({});
    const sampleIngredients = TestBed.inject(AdminIngredientsService);
    for (const identifier of [1, 2, 3, 4, 5, 6, 7]) {
      expect(sampleIngredients.recipeCost(identifier)).not.toBeNull();
    }
  });

  it('میانگین وزنی موجودی را محاسبه و خرید را یک بار هزینه ثبت می‌کند', () => {
    ingredients.addPurchase({ ingredientIdentifier: 1, quantity: 2000, amount: 600000, date: '2026-12-25', description: '' });
    ingredients.addPurchase({ ingredientIdentifier: 1, quantity: 1000, amount: 600000, date: '2026-12-25', description: '' });
    expect(ingredients.ingredients()[0].averageCost).toBe(400);
    expect(accounting.expenses().length).toBe(2);
    expect(ingredients.saveRecipe(1, [{ ingredientIdentifier: 1, quantity: 100 }])).toBeTrue();
    expect(ingredients.recipeCost(1)).toBe(40000);
  });

  it('موجودی و بهای فروش را در پرداخت ثبت می‌کند و خرید بعدی سود قبلی را تغییر نمی‌دهد', () => {
    ingredients.addPurchase({ ingredientIdentifier: 1, quantity: 1000, amount: 300000, date: '2026-12-25', description: '' });
    ingredients.addPurchase({ ingredientIdentifier: 2, quantity: 10, amount: 100000, date: '2026-12-25', description: '' });
    ingredients.saveRecipe(1, [{ ingredientIdentifier: 1, quantity: 100 }, { ingredientIdentifier: 2, quantity: 1 }]);
    orders.add({ identifier: 1, title: 'پیتزا', categoryIdentifier: 1, price: 100000, description: '', active: true, image: '', selectionGroupIdentifiers: [] }, []);
    orders.submit({ orderType: 'takeaway', customer: 'مشتری', phone: '۱', address: '' }, 90000, null, 'cash');
    expect(accounting.sales()[0].ingredientCost).toBe(40000);
    expect(ingredients.ingredients()[0].quantity).toBe(900);
    expect(ingredients.ingredients()[1].quantity).toBe(9);
    ingredients.addPurchase({ ingredientIdentifier: 1, quantity: 1000, amount: 600000, date: '2026-12-25', description: '' });
    expect(accounting.sales()[0].ingredientCost).toBe(40000);
  });

  it('برای موجودی ناکافی هزینه را نامشخص می‌گذارد و هیچ ماده‌ای کسر نمی‌کند', () => {
    ingredients.addPurchase({ ingredientIdentifier: 1, quantity: 50, amount: 10000, date: '2026-12-25', description: '' });
    ingredients.saveRecipe(1, [{ ingredientIdentifier: 1, quantity: 100 }]);
    expect(ingredients.consumeForSale([{ productIdentifier: 1, quantity: 1 }])).toBeNull();
    expect(ingredients.ingredients()[0].quantity).toBe(50);
  });
});
