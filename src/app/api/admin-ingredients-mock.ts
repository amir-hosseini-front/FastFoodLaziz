import type { IngredientPurchase, IngredientUnit, ProductRecipe } from './admin-ingredients.service';

export const mockIngredients: { identifier: number; name: string; unit: IngredientUnit; quantity: number; amount: number }[] = [
  { identifier: 1, name: 'نان برگر', unit: 'piece', quantity: 100, amount: 2500000 },
  { identifier: 2, name: 'گوشت برگر', unit: 'gram', quantity: 20000, amount: 10000000 },
  { identifier: 3, name: 'پنیر چدار', unit: 'gram', quantity: 5000, amount: 3000000 },
  { identifier: 4, name: 'کاهو', unit: 'gram', quantity: 5000, amount: 500000 },
  { identifier: 5, name: 'گوجه‌فرنگی', unit: 'gram', quantity: 10000, amount: 1000000 },
  { identifier: 6, name: 'خیارشور', unit: 'gram', quantity: 5000, amount: 750000 },
  { identifier: 7, name: 'سس برگر', unit: 'gram', quantity: 5000, amount: 1000000 },
  { identifier: 8, name: 'نان پیتزا', unit: 'piece', quantity: 100, amount: 3500000 },
  { identifier: 9, name: 'پنیر پیتزا', unit: 'gram', quantity: 20000, amount: 9000000 },
  { identifier: 10, name: 'پپرونی', unit: 'gram', quantity: 10000, amount: 7000000 },
  { identifier: 11, name: 'سس گوجه', unit: 'gram', quantity: 5000, amount: 750000 },
  { identifier: 12, name: 'ریحان', unit: 'gram', quantity: 2000, amount: 500000 },
  { identifier: 13, name: 'سیب‌زمینی', unit: 'gram', quantity: 30000, amount: 1800000 },
  { identifier: 14, name: 'روغن سرخ‌کردنی', unit: 'gram', quantity: 5000, amount: 1000000 },
  { identifier: 15, name: 'ادویه', unit: 'gram', quantity: 2000, amount: 600000 },
  { identifier: 16, name: 'نوشابه بسته‌بندی', unit: 'piece', quantity: 100, amount: 3000000 }
];

export const mockPurchases: IngredientPurchase[] = mockIngredients.map(ingredient => ({
  ingredientIdentifier: ingredient.identifier,
  quantity: ingredient.quantity,
  amount: ingredient.amount,
  date: '2025-01-01',
  description: 'خرید نمونه؛ اطلاعات واقعی نیست'
}));

export const mockRecipes: ProductRecipe[] = [
  { productIdentifier: 1, items: [{ ingredientIdentifier: 1, quantity: 1 }, { ingredientIdentifier: 2, quantity: 150 }, { ingredientIdentifier: 4, quantity: 20 }, { ingredientIdentifier: 5, quantity: 30 }, { ingredientIdentifier: 6, quantity: 20 }, { ingredientIdentifier: 7, quantity: 20 }] },
  { productIdentifier: 2, items: [{ ingredientIdentifier: 1, quantity: 1 }, { ingredientIdentifier: 2, quantity: 150 }, { ingredientIdentifier: 3, quantity: 25 }, { ingredientIdentifier: 4, quantity: 20 }, { ingredientIdentifier: 5, quantity: 30 }, { ingredientIdentifier: 6, quantity: 20 }, { ingredientIdentifier: 7, quantity: 20 }] },
  { productIdentifier: 3, items: [{ ingredientIdentifier: 1, quantity: 1 }, { ingredientIdentifier: 2, quantity: 300 }, { ingredientIdentifier: 4, quantity: 20 }, { ingredientIdentifier: 5, quantity: 30 }, { ingredientIdentifier: 6, quantity: 20 }, { ingredientIdentifier: 7, quantity: 20 }] },
  { productIdentifier: 4, groupIdentifier: 1, option: 'کوچک', items: [{ ingredientIdentifier: 8, quantity: 1 }, { ingredientIdentifier: 9, quantity: 180 }, { ingredientIdentifier: 10, quantity: 100 }, { ingredientIdentifier: 11, quantity: 50 }] },
  { productIdentifier: 4, groupIdentifier: 1, option: 'متوسط', items: [{ ingredientIdentifier: 8, quantity: 1 }, { ingredientIdentifier: 9, quantity: 270 }, { ingredientIdentifier: 10, quantity: 150 }, { ingredientIdentifier: 11, quantity: 75 }] },
  { productIdentifier: 4, groupIdentifier: 1, option: 'بزرگ', items: [{ ingredientIdentifier: 8, quantity: 1 }, { ingredientIdentifier: 9, quantity: 360 }, { ingredientIdentifier: 10, quantity: 200 }, { ingredientIdentifier: 11, quantity: 100 }] },
  { productIdentifier: 5, groupIdentifier: 1, option: 'کوچک', items: [{ ingredientIdentifier: 8, quantity: 1 }, { ingredientIdentifier: 9, quantity: 180 }, { ingredientIdentifier: 5, quantity: 80 }, { ingredientIdentifier: 11, quantity: 50 }, { ingredientIdentifier: 12, quantity: 10 }] },
  { productIdentifier: 5, groupIdentifier: 1, option: 'متوسط', items: [{ ingredientIdentifier: 8, quantity: 1 }, { ingredientIdentifier: 9, quantity: 270 }, { ingredientIdentifier: 5, quantity: 120 }, { ingredientIdentifier: 11, quantity: 75 }, { ingredientIdentifier: 12, quantity: 15 }] },
  { productIdentifier: 5, groupIdentifier: 1, option: 'بزرگ', items: [{ ingredientIdentifier: 8, quantity: 1 }, { ingredientIdentifier: 9, quantity: 360 }, { ingredientIdentifier: 5, quantity: 160 }, { ingredientIdentifier: 11, quantity: 100 }, { ingredientIdentifier: 12, quantity: 20 }] },
  { productIdentifier: 6, items: [{ ingredientIdentifier: 13, quantity: 250 }, { ingredientIdentifier: 14, quantity: 20 }, { ingredientIdentifier: 15, quantity: 5 }] },
  { productIdentifier: 7, items: [{ ingredientIdentifier: 16, quantity: 1 }] }
];
