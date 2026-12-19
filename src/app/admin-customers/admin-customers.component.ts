import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AdminCustomer, AdminCustomersService, CustomerDraft, normalizeCustomerPhone } from '../api/admin-customers.service';
import { AdminIconsComponent } from '../admin-dashboard/admin-icons/admin-icons.component';
import { AdminSidebarComponent } from '../admin-dashboard/admin-sidebar/admin-sidebar.component';
import { AdminMobileHeaderComponent } from '../admin-dashboard/admin-mobile-header/admin-mobile-header.component';
import { CustomerFormComponent } from './customer-form/customer-form.component';
import { CustomerListComponent } from './customer-list/customer-list.component';

@Component({
  selector: 'app-admin-customers',
  imports: [FormsModule, AdminIconsComponent, AdminSidebarComponent, AdminMobileHeaderComponent, CustomerFormComponent, CustomerListComponent],
  templateUrl: './admin-customers.component.html',
  styleUrl: './admin-customers.component.css'
})
export class AdminCustomersComponent {
  readonly service = inject(AdminCustomersService);
  readonly search = signal('');
  readonly filteredCustomers = computed(() => {
    const query = this.search().trim();
    const phoneQuery = normalizeCustomerPhone(query);
    return this.service.summaries().filter(customer => customer.name.includes(query) || (!!phoneQuery && normalizeCustomerPhone(customer.phone).includes(phoneQuery)));
  });
  menuOpen = false;
  formOpen = false;
  editingCustomer: AdminCustomer | null = null;
  customerToRemove: AdminCustomer | null = null;

  openForm(customer: AdminCustomer | null = null): void {
    this.editingCustomer = customer;
    this.formOpen = true;
  }

  saveCustomer(draft: CustomerDraft): void {
    if (this.service.save(draft, this.editingCustomer?.identifier)) this.formOpen = false;
  }

  removeCustomer(): void {
    if (this.customerToRemove) this.service.remove(this.customerToRemove.identifier);
    this.customerToRemove = null;
  }
}
