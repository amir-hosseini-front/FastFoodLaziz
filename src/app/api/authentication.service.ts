import { isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';

export interface MockCustomer { phoneNumber: string; name: string; birthDate?: string; gender?: string; firstName?: string; lastName?: string; email?: string; }

@Injectable({ providedIn: 'root' })
export class AuthenticationService {
  private readonly platformIdentifier = inject(PLATFORM_ID);
  private readonly storageKey = 'fast-food-laziz-customer';
  private readonly accountPrefix = 'fast-food-laziz-account-';
  readonly verificationCode = '1234';
  private readonly customer = signal<MockCustomer | null>(null);

  isLoggedIn(): boolean {
    if (this.customer()) return true;
    if (!isPlatformBrowser(this.platformIdentifier)) return false;
    try {
      const storedCustomer = localStorage.getItem(this.storageKey);
      if (!storedCustomer) return false;
      const customer = JSON.parse(storedCustomer) as MockCustomer;
      if (!/^09\d{9}$/.test(customer.phoneNumber) || typeof customer.name !== 'string') return false;
      this.customer.set(customer);
      return true;
    } catch { return false; }
  }

  verify(phoneNumber: string, name: string, code: string): boolean {
    if (!/^09\d{9}$/.test(phoneNumber) || code !== this.verificationCode) return false;
    let customer: MockCustomer = { phoneNumber, name };
    if (isPlatformBrowser(this.platformIdentifier)) {
      try {
        const storedAccount = localStorage.getItem(this.accountPrefix + phoneNumber);
        if (storedAccount) customer = { ...JSON.parse(storedAccount), phoneNumber, ...(name ? { name } : {}) };
      } catch { customer = { phoneNumber, name }; }
    }
    this.saveCustomer(customer);
    return true;
  }

  getCustomer(): MockCustomer | null { return this.isLoggedIn() ? this.customer() : null; }

  saveCustomer(customer: MockCustomer): void {
    this.customer.set(customer);
    if (isPlatformBrowser(this.platformIdentifier)) {
      try {
        localStorage.setItem(this.storageKey, JSON.stringify(customer));
        localStorage.setItem(this.accountPrefix + customer.phoneNumber, JSON.stringify(customer));
      } catch { return; }
    }
  }

  logout(): void {
    this.customer.set(null);
    if (isPlatformBrowser(this.platformIdentifier)) {
      try { localStorage.removeItem(this.storageKey); } catch { return; }
    }
  }
}
