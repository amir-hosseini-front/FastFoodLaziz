import { isPlatformBrowser } from '@angular/common';
import { Component, OnInit, PLATFORM_ID, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthenticationService } from '../api/authentication.service';
import { MenuService } from '../api/menu.service';
import { OrderHistoryService, SampleOrder } from '../api/order-history.service';
import { CustomerAddress, ProfileService } from '../api/profile.service';

@Component({ selector: 'app-order-review', imports: [FormsModule, RouterLink], templateUrl: './order-review.component.html', styleUrl: './order-review.component.css' })
export class OrderReviewComponent implements OnInit {
  readonly menu = inject(MenuService);
  private readonly authentication = inject(AuthenticationService);
  private readonly history = inject(OrderHistoryService);
  private readonly profile = inject(ProfileService);
  private readonly router = inject(Router);
  private readonly platformIdentifier = inject(PLATFORM_ID);
  readonly deliveryFee = 30000;
  addresses: CustomerAddress[] = [];
  selectedAddressIdentifier = '';
  confirmClear = false;
  errorMessage = '';
  submitting = false;

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformIdentifier)) return;
    const customer = this.authentication.getCustomer();
    if (!customer) { this.router.navigate(['/authentication']); return; }
    this.history.load(customer.phoneNumber);
    this.addresses = this.profile.getAddresses(customer.phoneNumber);
    this.selectedAddressIdentifier = this.addresses.find(address => address.isDefault)?.identifier ?? this.addresses[0]?.identifier ?? '';
  }

  get selectedProducts() { return this.menu.products.filter(product => this.menu.quantity(product.identifier) > 0); }
  formatPrice(price: number): string { return new Intl.NumberFormat('fa-IR').format(price); }
  clearCart(): void { this.menu.clearCart(); this.confirmClear = false; }
  submitOrder(): void {
    if (this.submitting || !this.selectedProducts.length) return;
    const customer = this.authentication.getCustomer();
    const address = this.addresses.find(item => item.identifier === this.selectedAddressIdentifier);
    if (!customer) { this.router.navigate(['/authentication']); return; }
    if (!address) { this.errorMessage = 'لطفاً آدرس تحویل را انتخاب یا ثبت کنید.'; return; }
    this.submitting = true;
    const now = new Date();
    const order: SampleOrder = {
      identifier: String(Date.now()),
      date: new Intl.DateTimeFormat('fa-IR', { year: 'numeric', month: 'long', day: 'numeric' }).format(now),
      time: new Intl.DateTimeFormat('fa-IR', { hour: '2-digit', minute: '2-digit', hour12: false }).format(now),
      status: 'preparing', address: address.address, deliveryFee: this.deliveryFee,
      items: this.selectedProducts.map(product => ({ productIdentifier: product.identifier, title: product.title, quantity: this.menu.quantity(product.identifier), price: product.price, image: product.image }))
    };
    this.history.load(customer.phoneNumber);
    this.history.add(order);
    this.menu.clearCart();
    this.router.navigate(['/order-success', order.identifier]);
  }
}
