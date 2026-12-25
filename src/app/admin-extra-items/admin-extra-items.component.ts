import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AdminExtraItemsService, ExtraItem, ExtraItemDraft } from '../api/admin-extra-items.service';
import { AdminProductsService } from '../api/admin-products.service';
import { AdminIconsComponent } from '../admin-dashboard/admin-icons/admin-icons.component';
import { AdminSidebarComponent } from '../admin-dashboard/admin-sidebar/admin-sidebar.component';
import { AdminMobileHeaderComponent } from '../admin-dashboard/admin-mobile-header/admin-mobile-header.component';

@Component({
  selector: 'app-admin-extra-items',
  imports: [FormsModule, AdminIconsComponent, AdminSidebarComponent, AdminMobileHeaderComponent],
  templateUrl: './admin-extra-items.component.html',
  styleUrl: './admin-extra-items.component.css'
})
export class AdminExtraItemsComponent {
  readonly extraItems = inject(AdminExtraItemsService);
  readonly products = inject(AdminProductsService);
  readonly search = signal('');
  menuOpen = false;
  formOpen = false;
  editingItem: ExtraItem | null = null;
  itemToRemove: ExtraItem | null = null;
  draft: ExtraItemDraft = { title: '', price: 0, active: true, productIdentifiers: [] };

  openForm(item: ExtraItem | null = null): void {
    this.editingItem = item;
    this.draft = item
      ? { title: item.title, price: item.price, active: item.active, productIdentifiers: [...item.productIdentifiers] }
      : { title: '', price: 0, active: true, productIdentifiers: [] };
    this.formOpen = true;
  }

  toggleProduct(identifier: number, event: Event): void {
    this.draft.productIdentifiers = (event.target as HTMLInputElement).checked
      ? [...this.draft.productIdentifiers, identifier]
      : this.draft.productIdentifiers.filter(productIdentifier => productIdentifier !== identifier);
  }

  save(): void {
    const title = this.draft.title.trim();
    if (!title || this.draft.price == null || !Number.isFinite(this.draft.price) || this.draft.price < 0) return;
    this.extraItems.save({ ...this.draft, title }, this.editingItem?.identifier);
    this.formOpen = false;
  }

  remove(): void {
    if (this.itemToRemove) this.extraItems.remove(this.itemToRemove.identifier);
    this.itemToRemove = null;
  }

  productNames(item: ExtraItem): string {
    return this.products.products().filter(product => item.productIdentifiers.includes(product.identifier)).map(product => product.title).join('، ') || 'بدون محصول';
  }
}
