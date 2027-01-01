import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CustomBurgerIngredient, CustomBurgerService } from '../api/custom-burger.service';
import { MenuService } from '../api/menu.service';
import { CartIconComponent } from '../cart-icon/cart-icon.component';

@Component({
  selector: 'app-custom-burger',
  imports: [RouterLink, CartIconComponent],
  templateUrl: './custom-burger.component.html',
  styleUrl: './custom-burger.component.css'
})
export class CustomBurgerComponent {
  readonly menu = inject(MenuService);
  private readonly customBurger = inject(CustomBurgerService);
  private readonly router = inject(Router);
  readonly quantities = signal<Record<string, number>>({ bun: 1, patty: 1 });
  readonly ingredientLayers = signal<string[]>(['patty']);
  get ingredients(): CustomBurgerIngredient[] { return this.customBurger.ingredients().filter(ingredient => ingredient.active); }
  quantity(ingredient: CustomBurgerIngredient): number { return this.quantities()[ingredient.identifier] ?? 0; }
  changeQuantity(ingredient: CustomBurgerIngredient, change: number): void {
    const previousQuantity = this.quantity(ingredient);
    const nextQuantity = Math.max(ingredient.minimum, Math.min(ingredient.maximum, previousQuantity + change));
    this.quantities.update(quantities => ({ ...quantities, [ingredient.identifier]: nextQuantity }));
    if (ingredient.identifier === 'bun' || nextQuantity === previousQuantity) return;
    this.ingredientLayers.update(layers => {
      const updatedLayers = [...layers];
      if (nextQuantity > previousQuantity) {
        for (let index = previousQuantity; index < nextQuantity; index++) updatedLayers.push(ingredient.identifier);
      } else {
        for (let index = nextQuantity; index < previousQuantity; index++) {
          const layerIndex = updatedLayers.lastIndexOf(ingredient.identifier);
          if (layerIndex !== -1) updatedLayers.splice(layerIndex, 1);
        }
      }
      return updatedLayers;
    });
  }
  get total(): number { return this.ingredients.reduce((total, ingredient) => total + ingredient.price * this.quantity(ingredient), 0); }
  get previewLayers(): string[] {
    const activeIdentifiers = new Set(this.ingredients.map(ingredient => ingredient.identifier));
    return ['bun-top', ...this.ingredientLayers().filter(identifier => activeIdentifiers.has(identifier)).reverse(), 'bun-bottom'];
  }
  get previewScale(): number { return Math.min(1, 6 / this.previewLayers.length); }
  ingredientImage(identifier: string): string { return `/custom-burger-${identifier === 'bun' ? 'bun-top' : identifier}.png`; }
  formatNumber(value: number): string { return new Intl.NumberFormat('fa-IR').format(value); }
  addToCart(): void {
    const selections = this.ingredients.filter(ingredient => this.quantity(ingredient) > 0).map(ingredient => ({ group: 'مواد', option: `${ingredient.title} (${this.formatNumber(ingredient.unitAmount * this.quantity(ingredient))} ${ingredient.unitLabel})`, price: ingredient.price * this.quantity(ingredient) }));
    this.menu.addToCart('custom-burger', 1, selections, '');
    this.router.navigate(['/order-review']);
  }
}
