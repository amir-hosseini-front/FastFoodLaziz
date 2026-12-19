import { Injectable, computed, inject, signal } from '@angular/core';
import { CatalogService } from './catalog.service';

export interface MenuCategory { identifier: string; title: string; image: string; imageUrl?: string; group: 'main' | 'extra'; }
export interface MenuProduct { identifier: string; category: string; title: string; description: string; price: number; image: string; imageUrl?: string; }

@Injectable({ providedIn: 'root' })
export class MenuService {
  private readonly catalog = inject(CatalogService);
  private readonly visibleCategories = computed<MenuCategory[]>(() => this.catalog.categories().filter(category => category.active).map(category => ({ identifier: String(category.identifier), title: category.title, image: category.emoji, imageUrl: category.image || undefined, group: category.group ?? 'main' })));
  private readonly visibleProducts = computed<MenuProduct[]>(() => this.catalog.products().filter(product => product.active).flatMap(product => {
    const category = this.visibleCategories().find(item => item.identifier === String(product.categoryIdentifier));
    return category ? [{ identifier: String(product.identifier), category: category.identifier, title: product.title, description: product.description, price: product.price, image: category.image, imageUrl: product.image || undefined }] : [];
  }));
  readonly quantities = signal<Record<string, number>>({});
  get categories(): MenuCategory[] { return this.visibleCategories(); }
  get products(): MenuProduct[] { return this.visibleProducts(); }
  quantity(identifier: string): number { return this.quantities()[identifier] ?? 0; }
  changeQuantity(identifier: string, change: number): void {
    if (!this.products.some(product => product.identifier === identifier)) return;
    this.quantities.update(quantities => ({ ...quantities, [identifier]: Math.max(0, (quantities[identifier] ?? 0) + change) }));
  }
  removeProduct(identifier: string): void { this.quantities.update(quantities => ({ ...quantities, [identifier]: 0 })); }
  clearCart(): void { this.quantities.set({}); }
  get totalCount(): number { return this.products.reduce((total, product) => total + this.quantity(product.identifier), 0); }
  get totalPrice(): number { return this.products.reduce((total, product) => total + product.price * this.quantity(product.identifier), 0); }
}
