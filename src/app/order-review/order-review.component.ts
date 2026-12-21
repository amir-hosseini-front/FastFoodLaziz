import { isPlatformBrowser } from '@angular/common';
import { Component, OnInit, PLATFORM_ID, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthenticationService } from '../api/authentication.service';
import { AdminDiscountsService } from '../api/admin-discounts.service';
import { MenuService } from '../api/menu.service';
import { OrderHistoryService, SampleOrder } from '../api/order-history.service';
import { CustomerAddress, ProfileService } from '../api/profile.service';
import { EmptyStateComponent } from '../empty-state/empty-state.component';
import { CartIconComponent } from '../cart-icon/cart-icon.component';
import { HomeNavigationComponent } from '../menu/home-navigation/home-navigation.component';

@Component({ selector: 'app-order-review', imports: [FormsModule, RouterLink, EmptyStateComponent, HomeNavigationComponent, CartIconComponent], templateUrl: './order-review.component.html', styleUrl: './order-review.component.css' })
export class OrderReviewComponent implements OnInit {
  readonly menu = inject(MenuService);
  private readonly authentication = inject(AuthenticationService);
  private readonly history = inject(OrderHistoryService);
  private readonly discounts = inject(AdminDiscountsService);
  readonly profile = inject(ProfileService);
  private readonly router = inject(Router);
  private readonly platformIdentifier = inject(PLATFORM_ID);
  readonly deliveryFee = 30000;
  readonly receiptMethods = [
    { value: 'delivery', title: 'ارسال' },
    { value: 'takeaway', title: 'بیرون‌بر' },
    { value: 'dine-in', title: 'حضوری' }
  ] as const;
  get receiptMethod() { return this.menu.checkoutDraft.receiptMethod; }
  set receiptMethod(value: 'delivery' | 'takeaway' | 'dine-in') { this.menu.checkoutDraft.receiptMethod = value; }
  get discountInput() { return this.menu.checkoutDraft.discountInput; }
  set discountInput(value: string) { this.menu.checkoutDraft.discountInput = value; }
  get appliedDiscountCode() { return this.menu.checkoutDraft.appliedDiscountCode; }
  set appliedDiscountCode(value: string) { this.menu.checkoutDraft.appliedDiscountCode = value; }
  discountError = '';
  addresses: CustomerAddress[] = [];
  selectedAddressIdentifier = '';
  confirmClear = false;
  errorMessage = '';
  submitting = false;

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformIdentifier)) return;
    const customer = this.authentication.getCustomer();
    if (!customer) return;
    this.history.load(customer.phoneNumber);
    this.addresses = this.profile.getAddresses(customer.phoneNumber);
    this.selectedAddressIdentifier = this.addresses.find(address => address.isDefault)?.identifier ?? this.addresses[0]?.identifier ?? '';
  }

  get selectedProducts() { return this.menu.availableCartItems.map(item => ({ ...item, product: this.menu.products.find(product => product.identifier === item.productIdentifier)! })); }
  get selectedAddress() { return this.addresses.find(address => address.identifier === this.selectedAddressIdentifier); }
  get discountQuote() { return this.appliedDiscountCode ? this.discounts.quote(this.appliedDiscountCode, this.menu.totalPrice) : { amount: 0, error: '' }; }
  get applicableDeliveryFee(): number { return this.receiptMethod === 'delivery' ? this.deliveryFee : 0; }
  get total(): number { return this.menu.totalPrice - this.discountQuote.amount + this.applicableDeliveryFee; }
  formatPrice(price: number): string { return new Intl.NumberFormat('fa-IR').format(price); }
  clearCart(): void { this.menu.clearCart(); this.confirmClear = false; }
  applyDiscount(): void {
    const code = this.discountInput.trim().toUpperCase();
    const quote = this.discounts.quote(code, this.menu.totalPrice);
    this.discountError = quote.error;
    this.appliedDiscountCode = quote.error ? '' : code;
  }
  resetDiscount(): void { this.appliedDiscountCode = ''; this.discountError = ''; }
  submitOrder(): void {
    if (this.submitting || !this.selectedProducts.length) return;
    const customer = this.authentication.getCustomer();
    const address = this.addresses.find(item => item.identifier === this.selectedAddressIdentifier);
    if (!customer) { this.router.navigate(['/authentication']); return; }
    if (this.receiptMethod === 'delivery' && !address) { this.errorMessage = 'لطفاً آدرس تحویل را انتخاب یا ثبت کنید.'; return; }
    if (this.discountQuote.error) { this.errorMessage = this.discountQuote.error; return; }
    this.submitting = true;
    const now = new Date();
    const order: SampleOrder = {
      identifier: String(Date.now()),
      date: new Intl.DateTimeFormat('fa-IR', { year: 'numeric', month: 'long', day: 'numeric' }).format(now),
      time: new Intl.DateTimeFormat('fa-IR', { hour: '2-digit', minute: '2-digit', hour12: false }).format(now),
      status: 'preparing', address: this.receiptMethod === 'delivery' ? [this.profile.formatAddress(address!), address!.description && address!.description !== 'آدرس نمونه' ? `توضیحات پیک: ${address!.description}` : ''].filter(Boolean).join('، ') : (this.receiptMethod === 'takeaway' ? 'بیرون‌بر' : 'حضوری'), deliveryFee: this.applicableDeliveryFee,
      receiptMethod: this.receiptMethod, discountAmount: this.discountQuote.amount, discountCode: this.appliedDiscountCode,
      items: this.selectedProducts.map(item => ({ productIdentifier: item.productIdentifier, title: item.product.title, quantity: item.quantity, price: item.unitPrice, image: item.product.image, imageUrl: item.product.imageUrl, selections: item.selections, note: item.note }))
    };
    this.history.load(customer.phoneNumber);
    this.history.add(order);
    if (this.appliedDiscountCode) this.discounts.consume(this.appliedDiscountCode);
    this.menu.clearCart();
    this.router.navigate(['/order-success', order.identifier]);
  }
}
