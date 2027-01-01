import { Injectable, inject, signal } from '@angular/core';
import { AdminAccountingService } from './admin-accounting.service';
import { mockIngredients, mockPurchases, mockRecipes } from './admin-ingredients-mock';

export type IngredientUnit = 'gram' | 'piece';
export interface Ingredient {
  identifier: number;
  name: string;
  unit: IngredientUnit;
  quantity: number;
  averageCost: number | null;
}
export interface IngredientPurchase {
  ingredientIdentifier: number;
  quantity: number;
  amount: number;
  date: string;
  description: string;
}
export interface RecipeItem {
  ingredientIdentifier: number;
  quantity: number;
}
export interface ProductRecipe {
  productIdentifier: number;
  items: RecipeItem[];
  groupIdentifier?: number;
  option?: string;
}
export interface ProductConsumption {
  productIdentifier: number;
  quantity: number;
  selections?: readonly { groupIdentifier?: number; option: string }[];
}

@Injectable({ providedIn: 'root' })
export class AdminIngredientsService {
  private readonly accounting = inject(AdminAccountingService);
  readonly ingredients = signal<readonly Ingredient[]>(mockIngredients.map(ingredient => ({ identifier: ingredient.identifier, name: ingredient.name, unit: ingredient.unit, quantity: ingredient.quantity, averageCost: ingredient.amount / ingredient.quantity })));
  readonly purchases = signal<readonly IngredientPurchase[]>(mockPurchases.map(purchase => ({ ...purchase })));
  readonly recipes = signal<readonly ProductRecipe[]>(mockRecipes.map(recipe => ({ ...recipe, items: recipe.items.map(item => ({ ...item })) })));

  constructor() {
    for (const purchase of mockPurchases) {
      const ingredient = mockIngredients.find(entry => entry.identifier === purchase.ingredientIdentifier);
      if (ingredient) this.accounting.addExpense({ productName: ingredient.name, amount: purchase.amount, date: purchase.date, description: purchase.description });
    }
  }

  addIngredient(name: string, unit: IngredientUnit): boolean {
    const trimmedName = name.trim();
    if (!trimmedName || !['gram', 'piece'].includes(unit) || this.ingredients().some(ingredient => ingredient.name === trimmedName)) return false;
    const identifier = this.ingredients().reduce((highest, ingredient) => Math.max(highest, ingredient.identifier), 0) + 1;
    this.ingredients.update(ingredients => [...ingredients, { identifier, name: trimmedName, unit, quantity: 0, averageCost: null }]);
    return true;
  }

  addPurchase(purchase: IngredientPurchase): boolean {
    const ingredient = this.ingredients().find(entry => entry.identifier === purchase.ingredientIdentifier);
    if (!ingredient || !Number.isFinite(purchase.quantity) || purchase.quantity <= 0 || (ingredient.unit === 'piece' && !Number.isInteger(purchase.quantity)) || !Number.isSafeInteger(purchase.amount) || purchase.amount <= 0 || !purchase.date) return false;
    const quantity = ingredient.quantity + purchase.quantity;
    const averageCost = ((ingredient.averageCost ?? 0) * ingredient.quantity + purchase.amount) / quantity;
    this.ingredients.update(ingredients => ingredients.map(entry => entry.identifier === ingredient.identifier ? { ...entry, quantity, averageCost } : entry));
    this.purchases.update(purchases => [{ ...purchase }, ...purchases]);
    this.accounting.addExpense({ productName: ingredient.name, amount: purchase.amount, date: purchase.date, description: purchase.description });
    return true;
  }

  saveRecipe(productIdentifier: number, items: RecipeItem[], groupIdentifier?: number, option?: string): boolean {
    const identifiers = new Set(items.map(item => item.ingredientIdentifier));
    if (!Number.isSafeInteger(productIdentifier) || productIdentifier <= 0 || (groupIdentifier !== undefined && (!Number.isSafeInteger(groupIdentifier) || groupIdentifier <= 0 || !option)) || !items.length || identifiers.size !== items.length || items.some(item => {
      const ingredient = this.ingredients().find(entry => entry.identifier === item.ingredientIdentifier);
      return !ingredient || !Number.isFinite(item.quantity) || item.quantity <= 0 || (ingredient.unit === 'piece' && !Number.isInteger(item.quantity));
    })) return false;
    this.recipes.update(recipes => [...recipes.filter(recipe => recipe.productIdentifier !== productIdentifier || (recipe.groupIdentifier === groupIdentifier && recipe.option !== option)), { productIdentifier, groupIdentifier, option, items: items.map(item => ({ ...item })) }]);
    return true;
  }

  recipeCost(productIdentifier: number, groupIdentifier?: number, option?: string): number | null {
    const recipe = this.recipes().find(entry => entry.productIdentifier === productIdentifier && entry.groupIdentifier === groupIdentifier && entry.option === option);
    if (!recipe) return null;
    let total = 0;
    for (const item of recipe.items) {
      const ingredient = this.ingredients().find(entry => entry.identifier === item.ingredientIdentifier);
      if (!ingredient || ingredient.averageCost === null) return null;
      total += ingredient.averageCost * item.quantity;
    }
    return total;
  }

  consumeForSale(items: readonly ProductConsumption[]): number | null {
    if (!items.length) return null;
    const requirements = new Map<number, number>();
    let totalCost = 0;
    for (const item of items) {
      const productRecipes = this.recipes().filter(entry => entry.productIdentifier === item.productIdentifier);
      const groupIdentifier = productRecipes.find(entry => entry.groupIdentifier !== undefined)?.groupIdentifier;
      const option = groupIdentifier === undefined ? undefined : item.selections?.find(selection => selection.groupIdentifier === groupIdentifier)?.option;
      const recipe = productRecipes.find(entry => entry.groupIdentifier === groupIdentifier && entry.option === option);
      const cost = this.recipeCost(item.productIdentifier, groupIdentifier, option);
      if (!recipe || cost === null || !Number.isSafeInteger(item.quantity) || item.quantity <= 0) return null;
      totalCost += cost * item.quantity;
      for (const recipeItem of recipe.items) requirements.set(recipeItem.ingredientIdentifier, (requirements.get(recipeItem.ingredientIdentifier) ?? 0) + recipeItem.quantity * item.quantity);
    }
    if ([...requirements].some(([identifier, quantity]) => (this.ingredients().find(ingredient => ingredient.identifier === identifier)?.quantity ?? 0) < quantity)) return null;
    this.ingredients.update(ingredients => ingredients.map(ingredient => ({ ...ingredient, quantity: ingredient.quantity - (requirements.get(ingredient.identifier) ?? 0) })));
    return totalCost;
  }
}
