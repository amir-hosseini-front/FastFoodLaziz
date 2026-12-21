import { isPlatformBrowser } from '@angular/common';
import { Component, OnInit, PLATFORM_ID, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthenticationService, MockCustomer } from '../api/authentication.service';
import { CustomerAddress, ProfileService } from '../api/profile.service';
import { HomeNavigationComponent } from '../menu/home-navigation/home-navigation.component';
import { ProfileSectionsComponent } from './profile-sections/profile-sections.component';

@Component({ selector: 'app-profile', imports: [FormsModule, RouterLink, HomeNavigationComponent, ProfileSectionsComponent], templateUrl: './profile.component.html', styleUrl: './profile.component.css' })
export class ProfileComponent implements OnInit {
  readonly authentication = inject(AuthenticationService);
  readonly profile = inject(ProfileService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly platformIdentifier = inject(PLATFORM_ID);
  section = '';
  customer: MockCustomer | null = null;
  addresses: CustomerAddress[] = [];
  addressTitle = '';
  addressType = '';
  addressText = '';
  addressDescription = '';
  addressBuildingNumber = '';
  addressUnit = '';
  addressIsDefault = false;
  editingAddressIdentifier = '';
  editingAddress = false;
  confirmLogout = false;
  confirmDeleteIdentifier = '';
  errorMessage = '';
  feedback = '';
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
    this.addresses = this.profile.getAddresses(this.customer.phoneNumber);
  }

  startAddress(address?: CustomerAddress): void {
    this.editingAddressIdentifier = address?.identifier ?? '';
    this.addressTitle = address && !['خانه', 'منزل', 'محل کار', 'سایر'].includes(address.title) ? address.title : '';
    this.addressType = !address ? '' : address.title === 'خانه' || address.title === 'منزل' ? 'خانه' : address.title === 'محل کار' ? 'محل کار' : 'سایر';
    this.addressText = address?.address ?? '';
    this.addressDescription = address?.description ?? '';
    this.addressBuildingNumber = address?.buildingNumber ?? '';
    this.addressUnit = address?.unit ?? '';
    this.addressIsDefault = address?.isDefault ?? false;
    this.errorMessage = '';
    this.editingAddress = true;
  }

  saveAddress(): void {
    if (!this.addressType || !this.addressText.trim() || !this.customer) { this.errorMessage = 'عنوان و آدرس کامل را وارد کنید.'; return; }
    const existingAddress = this.addresses.find(address => address.identifier === this.editingAddressIdentifier);
    const address: CustomerAddress = { identifier: existingAddress?.identifier ?? String(Date.now()), title: this.addressType === 'سایر' ? this.addressTitle.trim() || 'سایر' : this.addressType, address: this.addressText.trim(), buildingNumber: this.addressBuildingNumber.trim(), unit: this.addressUnit.trim(), description: this.addressDescription.trim(), isDefault: this.addressIsDefault };
    this.addresses = existingAddress ? this.addresses.map(item => item.identifier === address.identifier ? address : item) : [...this.addresses, address];
    if (address.isDefault) this.addresses = this.addresses.map(item => ({ ...item, isDefault: item.identifier === address.identifier }));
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

  logout(): void { this.authentication.logout(); this.router.navigate(['/']); }
}
