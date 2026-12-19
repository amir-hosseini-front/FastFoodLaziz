import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { AdminProduct } from '../../api/admin-products.service';
import { AdminCategoriesService } from '../../api/admin-categories.service';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css'
})
export class ProductListComponent {
  readonly categoriesService = inject(AdminCategoriesService);
  @Input() products: AdminProduct[] = [];
  @Output() edit = new EventEmitter<AdminProduct>();
  @Output() remove = new EventEmitter<AdminProduct>();

  categoryTitle(identifier: number): string {
    return this.categoriesService.categories().find(category => category.identifier === identifier)?.title ?? 'دسته‌بندی حذف‌شده';
  }
}
