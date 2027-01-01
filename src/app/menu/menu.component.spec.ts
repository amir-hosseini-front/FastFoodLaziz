import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { MenuComponent } from './menu.component';

describe('customer menu', () => {
  let component: MenuComponent;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter([]), { provide: ActivatedRoute, useValue: { snapshot: { data: { page: 'menu' } }, queryParams: of({}) } }] });
    component = TestBed.runInInjectionContext(() => new MenuComponent());
  });

  it('includes main products and extras in the menu and filters by category', () => {
    expect(component.visibleProducts.some(product => product.title === 'سیب‌زمینی مخصوص')).toBeTrue();
    const pizzaCategory = component.categories.find(category => category.title === 'پیتزا')!;
    component.selectCategory(pizzaCategory.identifier);
    expect(component.visibleProducts.length).toBeGreaterThan(0);
    expect(component.visibleProducts.every(product => product.category === pizzaCategory.identifier)).toBeTrue();
  });

  it('opens the menu with the selected home category', () => {
    const navigate = spyOn(component.router, 'navigate');
    const category = component.categories[0];
    component.openCategory(category.identifier);
    expect(navigate).toHaveBeenCalledWith(['/menu'], { queryParams: { category: category.identifier } });
  });

  it('selects the category supplied in the menu URL', () => {
    const category = component.categories[0];
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({ providers: [provideRouter([]), { provide: ActivatedRoute, useValue: { snapshot: { data: { page: 'menu' } }, queryParams: of({ category: category.identifier }) } }] });
    const menuComponent = TestBed.runInInjectionContext(() => new MenuComponent());
    expect(menuComponent.selectedCategory).toBe(category.identifier);
    expect(menuComponent.visibleProducts.every(product => product.category === category.identifier)).toBeTrue();
  });

  it('searches names and descriptions while allowing spaces in the input', () => {
    component.searchTerm = 'پنیر چدار';
    expect(component.visibleProducts.map(product => product.title)).toContain('چیزبرگر');
    component.updateSearch({ target: { value: 'پنیر ' } } as unknown as Event);
    expect(component.searchTerm).toBe('پنیر ');
  });
});
