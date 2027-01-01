import { CommonModule, Location } from '@angular/common';
import { Component, HostListener, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MenuProduct, MenuService } from '../api/menu.service';
import { HomeHeaderComponent } from './home-header/home-header.component';
import { HomeHeroComponent } from './home-hero/home-hero.component';
import { HomeCategoriesComponent } from './home-categories/home-categories.component';
import { HomeProductCardComponent } from './home-product-card/home-product-card.component';
import { HomeNavigationComponent } from './home-navigation/home-navigation.component';
import { EmptyStateComponent } from '../empty-state/empty-state.component';
import { CartIconComponent } from '../cart-icon/cart-icon.component';

@Component({ selector: 'app-menu', imports: [CommonModule, RouterLink, HomeHeaderComponent, HomeHeroComponent, HomeCategoriesComponent, HomeProductCardComponent, HomeNavigationComponent, EmptyStateComponent, CartIconComponent], templateUrl: './menu.component.html', styleUrl: './menu.component.css' })
export class MenuComponent {
  readonly menu = inject(MenuService);
  readonly route = inject(ActivatedRoute);
  readonly router = inject(Router);
  private readonly location = inject(Location);
  private readonly hasPreviousPage = !!this.router.getCurrentNavigation()?.previousNavigation;
  selectedCategory = 'all';
  searchTerm = '';
  private scrollContainer: HTMLElement | null = null;
  private pointerStart = 0;
  private scrollStart = 0;
  private dragging = false;

  @HostListener('pointerdown', ['$event'])
  startDraggingCategories(event: PointerEvent): void {
    if (event.pointerType !== 'mouse' || event.button !== 0 || !(event.target instanceof Element)) return;
    this.scrollContainer = event.target.closest<HTMLElement>('.menu-categories');
    if (!this.scrollContainer) return;
    this.pointerStart = event.clientX;
    this.scrollStart = this.scrollContainer.scrollLeft;
    this.dragging = false;
  }

  @HostListener('pointermove', ['$event'])
  dragCategories(event: PointerEvent): void {
    if (!this.scrollContainer) return;
    const distance = event.clientX - this.pointerStart;
    if (!this.dragging && Math.abs(distance) > 5) {
      this.dragging = true;
      this.scrollContainer.setPointerCapture(event.pointerId);
    }
    if (this.dragging) {
      event.preventDefault();
      this.scrollContainer.scrollLeft = this.scrollStart - distance;
    }
  }

  @HostListener('document:pointerup')
  @HostListener('document:pointercancel')
  stopDraggingCategories(): void {
    this.scrollContainer = null;
    this.dragging = false;
  }
  get page(): string { return this.route.snapshot.data['page']; }
  get categories() { return this.menu.categories; }
  get visibleProducts(): MenuProduct[] {
    return this.menu.products.filter(product => {
      const category = this.menu.categories.find(item => item.identifier === product.category);
      const groupMatches = this.page !== 'extras' || category?.group === 'extra';
      const searchTerm = this.searchTerm.trim();
      return groupMatches && (this.selectedCategory === 'all' || product.category === this.selectedCategory) && (product.title.includes(searchTerm) || product.description.includes(searchTerm));
    });
  }
  selectCategory(identifier: string): void {
    this.selectedCategory = identifier;
    this.searchTerm = '';
  }
  openCategory(identifier: string): void {
    this.router.navigate(['/menu'], { queryParams: { category: identifier } });
  }
  goBack(): void {
    if (this.hasPreviousPage) this.location.back();
    else this.router.navigate(['/']);
  }
  constructor() { this.route.queryParams.subscribe(parameters => { this.selectedCategory = this.page === 'extras' ? 'all' : parameters['category'] ?? 'all'; }); }
  updateSearch(event: Event): void { this.searchTerm = (event.target as HTMLInputElement).value; }
  continueOrder(): void { this.router.navigate(['/order-review']); }
  formatPrice(price: number): string { return new Intl.NumberFormat('fa-IR').format(price); }
}
