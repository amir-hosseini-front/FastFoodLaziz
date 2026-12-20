import { TestBed } from '@angular/core/testing';
import { AdminCategoriesService } from './admin-categories.service';
import { AdminProductsService } from './admin-products.service';
import { MenuService } from './menu.service';

describe('customer catalog', () => {
  let menu: MenuService;
  let categories: AdminCategoriesService;
  let products: AdminProductsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    menu = TestBed.inject(MenuService);
    categories = TestBed.inject(AdminCategoriesService);
    products = TestBed.inject(AdminProductsService);
  });

  it('reflects administrator category and product changes in the customer catalog', () => {
    categories.save({ title: 'دسته آزمایشی', description: '', active: true, image: '', emoji: '🍽️', group: 'main' });
    const category = categories.categories().find(item => item.title === 'دسته آزمایشی')!;
    products.save({ title: 'محصول آزمایشی', categoryIdentifier: category.identifier, description: '', price: 125000, active: true, image: '', selectionGroupIdentifiers: [] });
    const product = products.products().find(item => item.title === 'محصول آزمایشی')!;
    expect(menu.categories.some(item => item.identifier === String(category.identifier))).toBeTrue();
    expect(menu.products.find(item => item.identifier === String(product.identifier))?.price).toBe(125000);
    expect(categories.categories().find(item => item.identifier === category.identifier)?.productCount).toBe(1);
    products.save({ ...product, title: 'محصول ویرایش‌شده', price: 150000 }, product.identifier);
    expect(menu.products.find(item => item.identifier === String(product.identifier))?.price).toBe(150000);
    categories.save({ ...category, active: false }, category.identifier);
    expect(menu.products.some(item => item.identifier === String(product.identifier))).toBeFalse();
  });

  it('excludes unavailable products from the cart and does not reuse removed identifiers', () => {
    const product = products.products()[0];
    menu.changeQuantity(String(product.identifier), 2);
    expect(menu.totalCount).toBe(2);
    products.save({ ...product, active: false }, product.identifier);
    expect(menu.totalCount).toBe(0);
    products.remove(product.identifier);
    products.save({ ...product, title: 'محصول جدید' });
    expect(products.products().find(item => item.title === 'محصول جدید')?.identifier).not.toBe(product.identifier);
    expect(menu.totalCount).toBe(0);
  });

  it('keeps customized cart items separate and includes option prices', () => {
    const product = menu.products[0];
    menu.addToCart(product.identifier, 2, [{ group: 'مخلفات', option: 'پنیر', price: 30000 }], 'بدون پیاز');
    menu.addToCart(product.identifier, 1, [], '');
    expect(menu.availableCartItems.length).toBe(2);
    expect(menu.totalCount).toBe(3);
    expect(menu.totalPrice).toBe(product.price * 3 + 60000);
    menu.changeCartQuantity(menu.availableCartItems[0].identifier, -1);
    expect(menu.totalPrice).toBe(product.price * 2 + 30000);
  });
});
