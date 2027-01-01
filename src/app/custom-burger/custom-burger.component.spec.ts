import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { CustomBurgerService } from '../api/custom-burger.service';
import { MenuService } from '../api/menu.service';
import { CustomBurgerComponent } from './custom-burger.component';

describe('custom burger', () => {
  beforeEach(() => TestBed.configureTestingModule({ imports: [CustomBurgerComponent], providers: [provideRouter([])] }));

  it('keeps required ingredients, calculates amounts, and adds the configured burger to the cart', () => {
    const fixture = TestBed.createComponent(CustomBurgerComponent);
    const component = fixture.componentInstance;
    const bun = component.ingredients.find(ingredient => ingredient.identifier === 'bun')!;
    const patty = component.ingredients.find(ingredient => ingredient.identifier === 'patty')!;
    const cheese = component.ingredients.find(ingredient => ingredient.identifier === 'cheese')!;
    component.changeQuantity(bun, -1);
    component.changeQuantity(bun, 1);
    component.changeQuantity(patty, -1);
    component.changeQuantity(cheese, 2);
    fixture.detectChanges();
    expect(component.quantity(bun)).toBe(1);
    expect(component.quantity(patty)).toBe(1);
    expect(component.total).toBe(255000);
    expect(fixture.nativeElement.textContent).toContain('۲ عدد');
    expect(component.previewLayers.filter(layer => layer === 'cheese').length).toBe(2);
    expect(fixture.nativeElement.querySelectorAll('.burger-layer').length).toBe(5);
    component.changeQuantity(cheese, -2);
    expect(component.previewLayers).not.toContain('cheese');
    component.changeQuantity(cheese, 4);
    expect(component.previewLayers.filter(layer => layer === 'cheese').length).toBe(4);
    component.changeQuantity(cheese, -4);
    component.changeQuantity(cheese, 2);
    component.addToCart();
    const item = TestBed.inject(MenuService).cartItems()[0];
    expect(item.productIdentifier).toBe('custom-burger');
    expect(item.unitPrice).toBe(255000);
    expect(item.selections.some(selection => selection.option.includes('پنیر گودا (۲ عدد)'))).toBeTrue();
  });

  it('validates ingredient changes and protects required ingredients', () => {
    const service = TestBed.inject(CustomBurgerService);
    expect(service.updateIngredient('bun', 45000, false, 1)).toBeFalse();
    expect(service.updateIngredient('patty', 150000, false, 1)).toBeFalse();
    expect(service.updateIngredient('cheese', 30000, true, 0)).toBeFalse();
    expect(service.updateIngredient('cheese', 35000, true, 2)).toBeFalse();
    expect(service.updateIngredient('lettuce', 12000, true, 25)).toBeTrue();
    expect(service.ingredients().find(ingredient => ingredient.identifier === 'lettuce')?.unitAmount).toBe(25);
  });

  it('shows ingredients in the order they were added and removes the most recent matching layer', () => {
    const component = TestBed.createComponent(CustomBurgerComponent).componentInstance;
    const patty = component.ingredients.find(ingredient => ingredient.identifier === 'patty')!;
    const cheese = component.ingredients.find(ingredient => ingredient.identifier === 'cheese')!;
    component.changeQuantity(cheese, 1);
    component.changeQuantity(patty, 1);
    component.changeQuantity(cheese, 1);
    expect(component.previewLayers).toEqual(['bun-top', 'cheese', 'patty', 'cheese', 'patty', 'bun-bottom']);
    component.changeQuantity(cheese, -1);
    expect(component.previewLayers).toEqual(['bun-top', 'patty', 'cheese', 'patty', 'bun-bottom']);
  });
});
