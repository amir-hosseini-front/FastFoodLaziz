import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MenuProduct, MenuService } from '../api/menu.service';
import { AuthenticationService } from '../api/authentication.service';
import { HomeHeaderComponent } from './home-header/home-header.component';
import { HomeHeroComponent } from './home-hero/home-hero.component';
import { HomeCategoriesComponent } from './home-categories/home-categories.component';
import { HomeProductCardComponent } from './home-product-card/home-product-card.component';
import { HomeNavigationComponent } from './home-navigation/home-navigation.component';

@Component({ selector: 'app-menu', imports: [CommonModule, RouterLink, HomeHeaderComponent, HomeHeroComponent, HomeCategoriesComponent, HomeProductCardComponent, HomeNavigationComponent], templateUrl: './menu.component.html', styleUrl: './menu.component.css' })
export class MenuComponent {
  readonly menu = inject(MenuService);
  readonly route = inject(ActivatedRoute);
  readonly router = inject(Router);
  readonly authentication = inject(AuthenticationService);
  selectedCategory = 'all';
  searchTerm = '';
  get page(): string { return this.route.snapshot.data['page']; }
  get categories() { return this.menu.categories.filter(category => this.page === 'home' || category.group === 'main'); }
  get visibleProducts(): MenuProduct[] {
    return this.menu.products.filter(product => {
      const category = this.menu.categories.find(item => item.identifier === product.category);
      const groupMatches = this.page === 'home' || (this.page === 'menu' ? category?.group === 'main' : category?.group === 'extra');
      return groupMatches && (this.selectedCategory === 'all' || product.category === this.selectedCategory) && (product.title.includes(this.searchTerm) || product.description.includes(this.searchTerm));
    });
  }
  selectCategory(identifier: string): void {
    this.selectedCategory = identifier;
    this.searchTerm = '';
  }
  constructor() { this.route.queryParams.subscribe(parameters => { this.selectedCategory = this.page === 'extras' ? 'all' : parameters['category'] ?? 'all'; }); }
  updateSearch(event: Event): void { this.searchTerm = (event.target as HTMLInputElement).value.trim(); }
  continueOrder(): void { this.router.navigate([this.authentication.isLoggedIn() ? '/order-review' : '/authentication']); }
  formatPrice(price: number): string { return new Intl.NumberFormat('fa-IR').format(price); }
}
