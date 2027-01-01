import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { MenuService } from '../api/menu.service';
import { HomeHeaderComponent } from '../menu/home-header/home-header.component';
import { HomeNavigationComponent } from '../menu/home-navigation/home-navigation.component';

@Component({
  selector: 'app-custom-food-choice',
  imports: [HomeHeaderComponent, HomeNavigationComponent],
  templateUrl: './custom-food-choice.component.html',
  styleUrl: './custom-food-choice.component.css'
})
export class CustomFoodChoiceComponent {
  readonly menu = inject(MenuService);
  private readonly router = inject(Router);
  openPizza(): void {
    this.router.navigate(['/custom-food/pizza']);
  }

  openBurger(): void {
    this.router.navigate(['/custom-food/burger']);
  }

  openCart(): void {
    this.router.navigate(['/order-review']);
  }
}
