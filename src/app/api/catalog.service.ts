import { Injectable, computed, signal } from '@angular/core';
import type { AdminCategory, AdminCategoryDraft } from './admin-categories.service';
import type { AdminProduct, AdminProductDraft } from './admin-products.service';

@Injectable({ providedIn: 'root' })
export class CatalogService {
  private readonly categoryRecords = signal<AdminCategory[]>([
    { identifier: 1, title: 'برگر', description: 'انواع برگرهای مخصوص با گوشت تازه', productCount: 0, active: true, image: 'category-burger-transparent.png', emoji: '🍔', group: 'main' },
    { identifier: 2, title: 'پیتزا', description: 'مجموعه‌ای از پیتزاهای کلاسیک و ویژه', productCount: 0, active: true, image: 'category-pizza-transparent.png', emoji: '🍕', group: 'main' },
    { identifier: 4, title: 'سیب‌زمینی', description: 'مخلفات خوشمزه', productCount: 0, active: true, image: 'category-fries-transparent.png', emoji: '🍟', group: 'extra' },
    { identifier: 5, title: 'سالاد', description: 'سالادهای تازه', productCount: 0, active: true, image: 'category-salad-transparent.png', emoji: '🥗', group: 'extra' },
    { identifier: 3, title: 'نوشیدنی', description: 'نوشیدنی‌های سرد و گرم متنوع', productCount: 0, active: true, image: 'category-drink-transparent.png', emoji: '🥤', group: 'extra' }
  ]);
  private readonly productRecords = signal<AdminProduct[]>([
    { identifier: 1, title: 'برگر کلاسیک', categoryIdentifier: 1, price: 219000, description: 'برگر خوش‌طعم با سبزیجات تازه', active: true, image: 'food-burger-warm.png', selectionGroupIdentifiers: [2] },
    { identifier: 2, title: 'چیزبرگر', categoryIdentifier: 1, price: 249000, description: 'برگر با پنیر چدار', active: true, image: 'food-burger-warm.png', selectionGroupIdentifiers: [2] },
    { identifier: 3, title: 'برگر دوبل', categoryIdentifier: 1, price: 349000, description: 'دوبل برگر مخصوص', active: true, image: 'food-burger-warm.png', selectionGroupIdentifiers: [2] },
    { identifier: 4, title: 'پیتزا پپرونی', categoryIdentifier: 2, price: 459000, description: 'خمیر تازه، پنیر موزارلا، پپرونی و سس مخصوص', active: true, image: 'food-pepperoni.png', selectionGroupIdentifiers: [1, 4] },
    { identifier: 5, title: 'پیتزا مارگاریتا', categoryIdentifier: 2, price: 399000, description: 'خمیر تازه، پنیر موزارلا، گوجه تازه و ریحان', active: true, image: '', selectionGroupIdentifiers: [1, 4] },
    { identifier: 6, title: 'سیب‌زمینی مخصوص', categoryIdentifier: 4, price: 119000, description: 'سیب‌زمینی طلایی و ترد با ادویه لذیذ', active: true, image: 'food-fries.png', selectionGroupIdentifiers: [] },
    { identifier: 7, title: 'نوشابه', categoryIdentifier: 3, price: 49000, description: 'نوشابه خنک', active: true, image: '', selectionGroupIdentifiers: [] }
  ]);
  readonly products = this.productRecords.asReadonly();
  readonly categories = computed(() => this.categoryRecords().map(category => ({ ...category, productCount: this.products().filter(product => product.categoryIdentifier === category.identifier).length })));
  private nextCategoryIdentifier = 6;
  private nextProductIdentifier = 8;

  saveCategory(draft: AdminCategoryDraft, identifier?: number): void {
    this.categoryRecords.update(categories => identifier === undefined
      ? [...categories, { ...draft, identifier: this.nextCategoryIdentifier++, productCount: 0 }]
      : categories.map(category => category.identifier === identifier ? { ...category, ...draft } : category));
  }
  removeCategory(identifier: number): void { this.categoryRecords.update(categories => categories.filter(category => category.identifier !== identifier)); }
  saveProduct(draft: AdminProductDraft, identifier?: number): void {
    const copiedDraft = { ...draft, selectionGroupIdentifiers: [...draft.selectionGroupIdentifiers] };
    this.productRecords.update(products => identifier === undefined
      ? [...products, { ...copiedDraft, identifier: this.nextProductIdentifier++ }]
      : products.map(product => product.identifier === identifier ? { ...product, ...copiedDraft } : product));
  }
  removeProduct(identifier: number): void { this.productRecords.update(products => products.filter(product => product.identifier !== identifier)); }
}
