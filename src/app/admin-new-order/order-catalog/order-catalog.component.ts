import { Component, EventEmitter, Output, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AdminProduct, AdminProductsService } from '../../api/admin-products.service';
import { AdminCategoriesService } from '../../api/admin-categories.service';

@Component({
  selector: 'app-order-catalog',
  imports: [FormsModule],
  templateUrl: './order-catalog.component.html',
  styleUrl: './order-catalog.component.css'
})
export class OrderCatalogComponent {
  readonly productsService = inject(AdminProductsService);
  readonly categoriesService = inject(AdminCategoriesService);
  @Output() chooseProduct = new EventEmitter<AdminProduct>();
  readonly search = signal('');
  readonly category = signal(0);
  readonly categories = computed(() => this.categoriesService.categories().filter(category => category.active));
  readonly products = computed(() => this.productsService.products().filter(product =>
    product.active && this.categories().some(category => category.identifier === product.categoryIdentifier) &&
    (this.category() === 0 || this.category() === product.categoryIdentifier) && product.title.includes(this.search().trim())));
}
