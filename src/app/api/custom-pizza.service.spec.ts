import { TestBed } from '@angular/core/testing';
import { CustomPizzaService } from './custom-pizza.service';

describe('custom pizza ingredients', () => {
  let customPizza: CustomPizzaService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    customPizza = TestBed.inject(CustomPizzaService);
  });

  it('updates price and availability for the shared ingredient list', () => {
    expect(customPizza.updateIngredient('olive', 25000, false)).toBeTrue();
    expect(customPizza.ingredients().find(ingredient => ingredient.identifier === 'olive')).toEqual(jasmine.objectContaining({ price: 25000, active: false }));
  });

  it('rejects invalid prices and prevents disabling the required dough', () => {
    expect(customPizza.updateIngredient('olive', -1, true)).toBeFalse();
    expect(customPizza.updateIngredient('olive', 2.5, true)).toBeFalse();
    expect(customPizza.updateIngredient('dough', 185000, false)).toBeFalse();
    expect(customPizza.ingredients().find(ingredient => ingredient.identifier === 'dough')?.active).toBeTrue();
    expect(customPizza.updateIngredient('unknown', 1000, true)).toBeFalse();
  });

  it('updates portion sizes and rejects invalid sizes', () => {
    expect(customPizza.updateIngredient('olive', 21000, true, 35)).toBeTrue();
    expect(customPizza.ingredients().find(ingredient => ingredient.identifier === 'olive')?.unitAmount).toBe(35);
    expect(customPizza.updateIngredient('olive', 21000, true, 0)).toBeFalse();
    expect(customPizza.updateIngredient('dough', 185000, true, 2)).toBeFalse();
  });
});
