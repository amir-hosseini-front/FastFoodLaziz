import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AdminProductsService, AdminProduct, AdminProductDraft } from '../api/admin-products.service';
import { AdminCategoriesService } from '../api/admin-categories.service';
import { AdminIconsComponent } from '../admin-dashboard/admin-icons/admin-icons.component';
import { AdminSidebarComponent } from '../admin-dashboard/admin-sidebar/admin-sidebar.component';
import { AdminMobileHeaderComponent } from '../admin-dashboard/admin-mobile-header/admin-mobile-header.component';
import { ProductFormComponent } from './product-form/product-form.component';
import { ProductListComponent } from './product-list/product-list.component';

@Component({
  selector: 'app-admin-products',
  imports: [FormsModule, AdminIconsComponent, AdminSidebarComponent, AdminMobileHeaderComponent, ProductFormComponent, ProductListComponent],
  templateUrl: './admin-products.component.html',
  styleUrl: './admin-products.component.css'
})
export class AdminProductsComponent {
  readonly productsService = inject(AdminProductsService);
  readonly categoriesService = inject(AdminCategoriesService);
  readonly search = signal('');
  readonly category = signal(0);
  readonly status = signal('all');
  readonly filteredProducts = computed(() => this.productsService.products().filter(product =>
    product.title.includes(this.search().trim()) &&
    (this.category() === 0 || product.categoryIdentifier === this.category()) &&
    (this.status() === 'all' || product.active === (this.status() === 'active'))));
  menuOpen = false;
  formOpen = false;
  editingProduct: AdminProduct | null = null;
  productToRemove: AdminProduct | null = null;

  openForm(product: AdminProduct | null = null): void {
    this.editingProduct = product;
    this.formOpen = true;
  }

  saveProduct(draft: AdminProductDraft): void {
    this.productsService.save(draft, this.editingProduct?.identifier);
    this.formOpen = false;
  }

  removeProduct(): void {
    if (this.productToRemove) this.productsService.remove(this.productToRemove.identifier);
    this.productToRemove = null;
  }
}
