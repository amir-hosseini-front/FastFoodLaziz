import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CustomPizzaIngredient, CustomPizzaService } from '../api/custom-pizza.service';
import { MenuService } from '../api/menu.service';
import { CartIconComponent } from '../cart-icon/cart-icon.component';

@Component({
  selector: 'app-custom-pizza',
  imports: [RouterLink, CartIconComponent],
  templateUrl: './custom-pizza.component.html',
  styleUrl: './custom-pizza.component.css'
})
export class CustomPizzaComponent {
  readonly menu = inject(MenuService);
  private readonly customPizza = inject(CustomPizzaService);
  get ingredients(): CustomPizzaIngredient[] { return this.customPizza.ingredients().filter(ingredient => ingredient.active); }
  private readonly router = inject(Router);
  readonly quantities = signal<Record<string, number>>({ dough: 1, cheese: 0, mushroom: 0, pepper: 0, olive: 0, pepperoni: 0 });

  quantity(ingredient: CustomPizzaIngredient): number { return this.quantities()[ingredient.identifier] ?? 0; }
  changeQuantity(ingredient: CustomPizzaIngredient, change: number): void {
    if (ingredient.identifier === 'dough') return;
    this.quantities.update(quantities => ({ ...quantities, [ingredient.identifier]: Math.max(ingredient.minimum, Math.min(9, this.quantity(ingredient) + change)) }));
  }
  get total(): number { return this.ingredients.reduce((total, ingredient) => total + ingredient.price * this.quantity(ingredient), 0); }
  get pizzaState(): string {
    const ingredients = this.customPizza.ingredients();
    if (ingredients.slice(1).every(ingredient => ingredient.active && this.quantity(ingredient) === 1)) return 'toppings';
    const cheese = ingredients.find(ingredient => ingredient.identifier === 'cheese');
    return cheese?.active && this.quantity(cheese) > 0 ? 'cheese' : 'base';
  }
  formatNumber(value: number): string { return new Intl.NumberFormat('fa-IR').format(value); }
  addToCart(): void {
    const selections = this.ingredients.filter(ingredient => this.quantity(ingredient) > 0).map(ingredient => ({ group: 'مواد', option: `${ingredient.title} × ${this.formatNumber(this.quantity(ingredient))}`, price: ingredient.price * this.quantity(ingredient) }));
    this.menu.addToCart('custom-pizza', 1, selections, '');
    this.router.navigate(['/order-review']);
  }
}
