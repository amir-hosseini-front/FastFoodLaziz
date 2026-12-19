import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AdminProduct, AdminProductDraft } from '../../api/admin-products.service';
import { AdminCategoriesService } from '../../api/admin-categories.service';
import { AdminSelectionGroupsService } from '../../api/admin-selection-groups.service';

@Component({
  selector: 'app-product-form',
  imports: [FormsModule],
  templateUrl: './product-form.component.html',
  styleUrl: './product-form.component.css'
})
export class ProductFormComponent {
  readonly categoriesService = inject(AdminCategoriesService);
  readonly groupsService = inject(AdminSelectionGroupsService);
  @Output() closeForm = new EventEmitter<void>();
  @Output() saveProduct = new EventEmitter<AdminProductDraft>();
  @Input() set product(product: AdminProduct | null) {
    this.editing = product !== null;
    this.draft = product
      ? { title: product.title, categoryIdentifier: product.categoryIdentifier, price: product.price, description: product.description, active: product.active, image: product.image, selectionGroupIdentifiers: [...product.selectionGroupIdentifiers] }
      : { title: '', categoryIdentifier: 0, price: 0, description: '', active: true, image: '', selectionGroupIdentifiers: [] };
  }
  editing = false;
  imageError = '';
  draft: AdminProductDraft = { title: '', categoryIdentifier: 0, price: 0, description: '', active: true, image: '', selectionGroupIdentifiers: [] };

  toggleGroup(identifier: number, event: Event): void {
    const checked = (event.target as HTMLInputElement).checked;
    this.draft.selectionGroupIdentifiers = checked
      ? [...this.draft.selectionGroupIdentifiers, identifier]
      : this.draft.selectionGroupIdentifiers.filter(groupIdentifier => groupIdentifier !== identifier);
  }

  selectImage(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      this.imageError = 'لطفاً یک فایل تصویری انتخاب کنید.';
      return;
    }
    this.imageError = '';
    const reader = new FileReader();
    reader.onload = () => { this.draft.image = typeof reader.result === 'string' ? reader.result : ''; };
    reader.readAsDataURL(file);
  }

  submit(): void {
    const title = this.draft.title.trim();
    if (!title || !this.categoriesService.categories().some(category => category.identifier === this.draft.categoryIdentifier) || this.draft.price == null || this.draft.price < 0) return;
    this.saveProduct.emit({ ...this.draft, title, description: this.draft.description.trim() });
  }
}
