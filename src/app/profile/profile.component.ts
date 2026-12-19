import { isPlatformBrowser } from '@angular/common';
import { Component, OnInit, PLATFORM_ID, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthenticationService, MockCustomer } from '../api/authentication.service';
import { CustomerAddress, ProfileService } from '../api/profile.service';

@Component({ selector: 'app-profile', imports: [FormsModule, RouterLink], templateUrl: './profile.component.html', styleUrl: './profile.component.css' })
export class ProfileComponent implements OnInit {
  readonly authentication = inject(AuthenticationService);
  readonly profile = inject(ProfileService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly platformIdentifier = inject(PLATFORM_ID);
  section = '';
  customer: MockCustomer | null = null;
  addresses: CustomerAddress[] = [];
  customerName = '';
  birthDate = '';
  gender = '';
  addressTitle = '';
  addressText = '';
  addressDescription = '';
  editingAddressIdentifier = '';
  editingAddress = false;
  confirmLogout = false;
  confirmDeleteIdentifier = '';
  errorMessage = '';
  feedback = '';
  supportSubject = '';
  supportMessage = '';
  loadSampleAddresses(): void {
    if (!this.customer || this.addresses.length) return;
    this.addresses = this.profile.sampleAddresses();
    this.profile.saveAddresses(this.customer.phoneNumber, this.addresses);
  }

  ngOnInit(): void {
    this.route.paramMap.subscribe(parameters => {
      this.section = parameters.get('section') ?? '';
      this.editingAddress = false;
      this.errorMessage = '';
      this.feedback = '';
    });
    if (!isPlatformBrowser(this.platformIdentifier)) return;
    this.customer = this.authentication.getCustomer();
    if (!this.customer) {
      this.router.navigate(['/authentication'], { queryParams: { returnTo: this.section === 'orders' ? 'orders' : 'profile' } });
      return;
    }
    this.customerName = this.customer.name;
    this.birthDate = this.customer.birthDate ?? '';
    this.gender = this.customer.gender ?? '';
    this.addresses = this.profile.getAddresses(this.customer.phoneNumber);
  }

  saveAccount(): void {
    if (!this.customerName.trim() || !this.customer) { this.errorMessage = 'لطفاً نام و نام خانوادگی را وارد کنید.'; return; }
    this.customer = { ...this.customer, name: this.customerName.trim(), birthDate: this.birthDate, gender: this.gender };
    this.authentication.saveCustomer(this.customer);
    this.errorMessage = '';
    this.feedback = 'اطلاعات شما ذخیره شد.';
  }

  startAddress(address?: CustomerAddress): void {
    this.editingAddressIdentifier = address?.identifier ?? '';
    this.addressTitle = address?.title ?? '';
    this.addressText = address?.address ?? '';
    this.addressDescription = address?.description ?? '';
    this.errorMessage = '';
    this.editingAddress = true;
  }

  saveAddress(): void {
    if (!this.addressTitle.trim() || !this.addressText.trim() || !this.customer) { this.errorMessage = 'عنوان و آدرس کامل را وارد کنید.'; return; }
    const existingAddress = this.addresses.find(address => address.identifier === this.editingAddressIdentifier);
    const address: CustomerAddress = { identifier: existingAddress?.identifier ?? String(Date.now()), title: this.addressTitle.trim(), address: this.addressText.trim(), description: this.addressDescription.trim(), isDefault: existingAddress?.isDefault ?? this.addresses.length === 0 };
    this.addresses = existingAddress ? this.addresses.map(item => item.identifier === address.identifier ? address : item) : [...this.addresses, address];
    this.profile.saveAddresses(this.customer.phoneNumber, this.addresses);
    this.editingAddress = false;
    this.errorMessage = '';
  }

  selectDefault(identifier: string): void {
    if (!this.customer) return;
    this.addresses = this.addresses.map(address => ({ ...address, isDefault: address.identifier === identifier }));
    this.profile.saveAddresses(this.customer.phoneNumber, this.addresses);
  }

  deleteAddress(): void {
    if (!this.customer) return;
    this.addresses = this.addresses.filter(address => address.identifier !== this.confirmDeleteIdentifier);
    if (this.addresses.length && !this.addresses.some(address => address.isDefault)) this.addresses[0] = { ...this.addresses[0], isDefault: true };
    this.profile.saveAddresses(this.customer.phoneNumber, this.addresses);
    this.confirmDeleteIdentifier = '';
  }

  sendMessage(): void {
    if (!this.supportSubject || !this.supportMessage.trim()) { this.errorMessage = 'موضوع و متن پیام را وارد کنید.'; return; }
    this.errorMessage = '';
    this.feedback = 'ارسال پیام پس از اتصال سرور فعال می‌شود؛ پیام شما ارسال یا ذخیره نشده است.';
  }

  logout(): void { this.authentication.logout(); this.router.navigate(['/']); }
}
