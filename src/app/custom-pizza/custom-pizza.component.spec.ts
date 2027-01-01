import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { CustomPizzaComponent } from './custom-pizza.component';

describe('custom pizza ingredient quantities', () => {
  it('keeps one dough and updates the displayed ingredient amount', () => {
    TestBed.configureTestingModule({ imports: [CustomPizzaComponent], providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(CustomPizzaComponent);
    fixture.detectChanges();
    const component = fixture.componentInstance;
    const dough = component.ingredients.find(ingredient => ingredient.identifier === 'dough')!;
    const cheese = component.ingredients.find(ingredient => ingredient.identifier === 'cheese')!;
    component.changeQuantity(dough, 1);
    component.changeQuantity(dough, -1);
    expect(component.quantity(dough)).toBe(1);
    const doughButtons = fixture.nativeElement.querySelectorAll('.ingredient')[0].querySelectorAll('button');
    expect(doughButtons[0].disabled).toBeTrue();
    expect(doughButtons[1].disabled).toBeTrue();
    component.changeQuantity(cheese, 2);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('.stepper span')[0].textContent).toContain('۱ عدد');
    expect(fixture.nativeElement.querySelectorAll('.stepper span')[1].textContent).toContain('۱۰۰ گرم');
  });
});
