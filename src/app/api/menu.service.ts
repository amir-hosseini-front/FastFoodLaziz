import { Injectable, computed, inject, signal } from '@angular/core';
import { CatalogService } from './catalog.service';
import { AdminSelectionGroupsService, SelectionGroup } from './admin-selection-groups.service';
import { AdminExtraItemsService } from './admin-extra-items.service';

export interface MenuCategory { identifier: string; title: string; image: string; imageUrl?: string; group: 'main' | 'extra'; }
export interface MenuProduct { identifier: string; category: string; title: string; description: string; price: number; image: string; imageUrl?: string; }
export interface CartSelection { group: string; option: string; price: number; }
export interface CartItem { identifier: string; productIdentifier: string; quantity: number; selections: CartSelection[]; note: string; unitPrice: number; }

@Injectable({ providedIn: 'root' })
export class MenuService {
  private readonly catalog = inject(CatalogService);
  private readonly selectionGroups = inject(AdminSelectionGroupsService);
  private readonly extraItems = inject(AdminExtraItemsService);
  private readonly visibleCategories = computed<MenuCategory[]>(() => this.catalog.categories().filter(category => category.active).map(category => ({ identifier: String(category.identifier), title: category.title, image: category.emoji, imageUrl: category.image || undefined, group: category.group ?? 'main' })));
  private readonly visibleProducts = computed<MenuProduct[]>(() => this.catalog.products().filter(product => product.active).flatMap(product => {
    const category = this.visibleCategories().find(item => item.identifier === String(product.categoryIdentifier));
    return category ? [{ identifier: String(product.identifier), category: category.identifier, title: product.title, description: product.description, price: product.price, image: category.image, imageUrl: product.image || undefined }] : [];
  }));
  readonly cartItems = signal<CartItem[]>([]);
  readonly checkoutDraft: { receiptMethod: 'delivery' | 'takeaway' | 'dine-in'; discountInput: string; appliedDiscountCode: string } = { receiptMethod: 'delivery', discountInput: '', appliedDiscountCode: '' };
  get categories(): MenuCategory[] { return this.visibleCategories(); }
  get products(): MenuProduct[] { return [...this.visibleProducts(), { identifier: 'custom-pizza', category: 'custom', title: 'پیتزای دلخواه', description: 'پیتزا با مواد انتخابی شما', price: 0, image: '🍕' }, { identifier: 'custom-burger', category: 'custom', title: 'برگر دلخواه', description: 'برگر با مواد انتخابی شما', price: 0, image: '🍔' }]; }
  groupsForProduct(identifier: string): SelectionGroup[] {
    const product = this.catalog.products().find(item => String(item.identifier) === identifier);
    if (!product) return [];
    const groups = product.selectionGroupIdentifiers.flatMap(groupIdentifier => this.selectionGroups.groups().filter(group => group.active && group.identifier === groupIdentifier));
    const extras = this.extraItems.groupForProduct(product.identifier);
    return extras ? [...groups, extras] : groups;
  }
  quantity(identifier: string): number { return this.cartItems().filter(item => item.productIdentifier === identifier).reduce((total, item) => total + item.quantity, 0); }
  addToCart(productIdentifier: string, quantity: number, selections: CartSelection[], note: string): void {
    const product = this.products.find(item => item.identifier === productIdentifier);
    if (!product || quantity < 1) return;
    const copiedSelections = selections.map(selection => ({ ...selection }));
    const unitPrice = product.price + copiedSelections.reduce((total, selection) => total + selection.price, 0);
    const identifier = JSON.stringify([productIdentifier, copiedSelections, note, unitPrice]);
    this.cartItems.update(items => items.some(item => item.identifier === identifier)
      ? items.map(item => item.identifier === identifier ? { ...item, quantity: item.quantity + quantity } : item)
      : [...items, { identifier, productIdentifier, quantity, selections: copiedSelections, note, unitPrice }]);
  }
  changeCartQuantity(identifier: string, change: number): void {
    this.cartItems.update(items => items.map(item => item.identifier === identifier ? { ...item, quantity: item.quantity + change } : item).filter(item => item.quantity > 0));
  }
  changeQuantity(identifier: string, change: number): void {
    if (!this.products.some(product => product.identifier === identifier)) return;
    const item = this.cartItems().find(entry => entry.productIdentifier === identifier);
    if (change > 0) this.addToCart(identifier, change, [], '');
    else if (item) this.changeCartQuantity(item.identifier, change);
  }
  removeCartItem(identifier: string): void { this.cartItems.update(items => items.filter(item => item.identifier !== identifier)); }
  clearCart(): void { this.cartItems.set([]); this.checkoutDraft.receiptMethod = 'delivery'; this.checkoutDraft.discountInput = ''; this.checkoutDraft.appliedDiscountCode = ''; }
  get availableCartItems(): CartItem[] { return this.cartItems().filter(item => this.products.some(product => product.identifier === item.productIdentifier)); }
  get totalCount(): number { return this.availableCartItems.reduce((total, item) => total + item.quantity, 0); }
  get totalPrice(): number { return this.availableCartItems.reduce((total, item) => total + item.unitPrice * item.quantity, 0); }
}
