import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AdminDiscount, AdminDiscountsService, DiscountDraft } from '../api/admin-discounts.service';
import { AdminIconsComponent } from '../admin-dashboard/admin-icons/admin-icons.component';
import { AdminSidebarComponent } from '../admin-dashboard/admin-sidebar/admin-sidebar.component';
import { AdminMobileHeaderComponent } from '../admin-dashboard/admin-mobile-header/admin-mobile-header.component';
import { DiscountFormComponent } from './discount-form/discount-form.component';
import { DiscountListComponent } from './discount-list/discount-list.component';

@Component({
  selector: 'app-admin-discounts',
  imports: [FormsModule, AdminIconsComponent, AdminSidebarComponent, AdminMobileHeaderComponent, DiscountFormComponent, DiscountListComponent],
  templateUrl: './admin-discounts.component.html',
  styleUrl: './admin-discounts.component.css'
})
export class AdminDiscountsComponent {
  readonly service = inject(AdminDiscountsService);
  readonly search = signal('');
  readonly status = signal('all');
  readonly filteredDiscounts = computed(() => this.service.discounts().filter(discount => discount.code.includes(this.search().trim().toUpperCase()) && (this.status() === 'all' || this.service.status(discount) === this.status())));
  menuOpen = false;
  formOpen = false;
  editingDiscount: AdminDiscount | null = null;
  discountToRemove: AdminDiscount | null = null;

  openForm(discount: AdminDiscount | null = null): void { this.editingDiscount = discount; this.formOpen = true; }
  saveDiscount(draft: DiscountDraft): void { if (this.service.save(draft, this.editingDiscount?.identifier)) this.formOpen = false; }
  removeDiscount(): void { if (this.discountToRemove) this.service.remove(this.discountToRemove.identifier); this.discountToRemove = null; }
}
