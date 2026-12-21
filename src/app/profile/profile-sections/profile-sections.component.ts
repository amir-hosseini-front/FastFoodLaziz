import { Component, EventEmitter, Input, OnChanges, Output, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthenticationService, MockCustomer } from '../../api/authentication.service';

@Component({ selector: 'app-profile-sections', imports: [FormsModule], templateUrl: './profile-sections.component.html', styleUrl: './profile-sections.component.css' })
export class ProfileSectionsComponent implements OnChanges {
  @Input({ required: true }) customer!: MockCustomer;
  @Input({ required: true }) section = '';
  @Output() customerChange = new EventEmitter<MockCustomer>();
  private readonly authentication = inject(AuthenticationService);
  customerFirstName = '';
  customerLastName = '';
  customerEmail = '';
  supportMessage = '';
  errorMessage = '';
  feedback = '';

  ngOnChanges(): void {
    const nameParts = this.customer.name.trim().split(/\s+/);
    this.customerFirstName = this.customer.firstName ?? nameParts[0] ?? '';
    this.customerLastName = this.customer.lastName ?? nameParts.slice(1).join(' ');
    this.customerEmail = this.customer.email ?? '';
    this.errorMessage = '';
    this.feedback = '';
  }

  saveAccount(): void {
    if (!this.customerFirstName.trim() || !this.customerLastName.trim()) { this.errorMessage = 'لطفاً نام و نام خانوادگی را وارد کنید.'; return; }
    if (this.customerEmail.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.customerEmail.trim())) { this.errorMessage = 'لطفاً ایمیل معتبر وارد کنید.'; return; }
    this.customer = { ...this.customer, firstName: this.customerFirstName.trim(), lastName: this.customerLastName.trim(), name: `${this.customerFirstName.trim()} ${this.customerLastName.trim()}`, email: this.customerEmail.trim() };
    this.authentication.saveCustomer(this.customer);
    this.customerChange.emit(this.customer);
    this.errorMessage = '';
    this.feedback = 'اطلاعات شما ذخیره شد.';
  }

  sendMessage(): void {
    if (!this.supportMessage.trim()) { this.errorMessage = 'متن پیام را وارد کنید.'; return; }
    this.errorMessage = '';
    this.feedback = 'ارسال پیام پس از اتصال سرور فعال می‌شود؛ پیام شما ارسال یا ذخیره نشده است.';
  }
}
