import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AdminCustomer, AdminCustomersService, CustomerDraft, normalizeCustomerPhone } from '../../api/admin-customers.service';

@Component({
  selector: 'app-customer-form',
  imports: [FormsModule],
  templateUrl: './customer-form.component.html',
  styleUrl: './customer-form.component.css'
})
export class CustomerFormComponent {
  readonly service = inject(AdminCustomersService);
  @Output() closeForm = new EventEmitter<void>();
  @Output() saveCustomer = new EventEmitter<CustomerDraft>();
  @Input() set customer(customer: AdminCustomer | null) {
    this.identifier = customer?.identifier;
    this.draft = customer ? { name: customer.name, phone: customer.phone, address: customer.address, note: customer.note } : { name: '', phone: '', address: '', note: '' };
  }
  identifier?: number;
  draft: CustomerDraft = { name: '', phone: '', address: '', note: '' };
  attempted = false;

  get phoneValid(): boolean { return /^\+?\d{7,15}$/.test(normalizeCustomerPhone(this.draft.phone)); }
  get duplicatePhone(): boolean { return this.phoneValid && this.service.phoneExists(this.draft.phone, this.identifier); }
  submit(): void {
    this.attempted = true;
    if (this.draft.name.trim() && this.draft.address.trim() && this.phoneValid && !this.duplicatePhone) this.saveCustomer.emit(this.draft);
  }
}
