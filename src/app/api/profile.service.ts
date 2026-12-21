import { isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, inject } from '@angular/core';

export interface CustomerAddress { identifier: string; title: string; address: string; description: string; isDefault: boolean; buildingNumber?: string; unit?: string; }

@Injectable({ providedIn: 'root' })
export class ProfileService {
  private readonly platformIdentifier = inject(PLATFORM_ID);
  private readonly memoryAddresses: Record<string, CustomerAddress[]> = {};

  formatAddress(address: CustomerAddress): string {
    return [address.address, address.buildingNumber ? `پلاک ${address.buildingNumber}` : '', address.unit ? `واحد ${address.unit}` : ''].filter(Boolean).join('، ');
  }

  sampleAddresses(): CustomerAddress[] {
    return [
      { identifier: 'sample-home', title: 'منزل', address: 'تهران، خیابان بهار، پلاک ۱۲۳، واحد ۴', description: 'آدرس نمونه', isDefault: true },
      { identifier: 'sample-work', title: 'محل کار', address: 'تهران، خیابان سرو، پلاک ۴۵۶', description: 'آدرس نمونه', isDefault: false },
      { identifier: 'sample-other', title: 'آدرس دیگر', address: 'تهران، خیابان گلستان، پلاک ۷۸۹', description: 'آدرس نمونه', isDefault: false }
    ];
  }

  getAddresses(phoneNumber: string): CustomerAddress[] {
    if (this.memoryAddresses[phoneNumber]) return this.memoryAddresses[phoneNumber];
    if (!isPlatformBrowser(this.platformIdentifier)) return [];
    try {
      const storedAddresses = localStorage.getItem('fast-food-laziz-addresses-' + phoneNumber);
      const addresses = storedAddresses === null ? this.sampleAddresses() : JSON.parse(storedAddresses);
      this.memoryAddresses[phoneNumber] = Array.isArray(addresses) ? addresses : [];
    } catch { this.memoryAddresses[phoneNumber] = []; }
    return this.memoryAddresses[phoneNumber];
  }

  saveAddresses(phoneNumber: string, addresses: CustomerAddress[]): void {
    this.memoryAddresses[phoneNumber] = addresses;
    if (isPlatformBrowser(this.platformIdentifier)) {
      try { localStorage.setItem('fast-food-laziz-addresses-' + phoneNumber, JSON.stringify(addresses)); } catch { return; }
    }
  }
}
