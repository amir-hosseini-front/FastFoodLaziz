import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CartIconComponent } from '../../cart-icon/cart-icon.component';
import { AdminNewOrderService, AdminOrderDetails } from '../../api/admin-new-order.service';
import { AdminDiscountsService } from '../../api/admin-discounts.service';
import { AccountingPaymentMethod } from '../../api/admin-accounting.service';

@Component({
  selector: 'app-order-cart',
  imports: [FormsModule, CartIconComponent],
  templateUrl: './order-cart.component.html',
  styleUrl: './order-cart.component.css'
})
export class OrderCartComponent {
  readonly cart = inject(AdminNewOrderService);
  readonly discounts = inject(AdminDiscountsService);
  @Input() mobileOpen = false;
  @Output() closeCart = new EventEmitter<void>();
  details: AdminOrderDetails = { orderType: 'delivery', customer: '', phone: '', address: '' };
  success = false;
  discountInput = '';
  discountError = '';
  paymentMethod: AccountingPaymentMethod | '' = '';

  get discountQuote(): { amount: number; error: string } {
    return this.cart.appliedDiscountCode() ? this.discounts.quote(this.cart.appliedDiscountCode(), this.cart.subtotal()) : { amount: 0, error: '' };
  }

  applyDiscount(): void {
    const code = this.discountInput.trim().toUpperCase();
    const quote = this.discounts.quote(code, this.cart.subtotal());
    this.discountError = quote.error;
    this.cart.appliedDiscountCode.set(quote.error ? '' : code);
  }

  clearDiscount(): void {
    this.cart.appliedDiscountCode.set('');
    this.discountInput = '';
    this.discountError = '';
  }

  submit(): void {
    if (!this.cart.count() || !this.details.customer.trim() || !this.details.phone.trim() || (this.details.orderType === 'delivery' && !this.details.address.trim())) return;
    const code = this.cart.appliedDiscountCode();
    const quote = this.discountQuote;
    if (code && quote.error) { this.discountError = quote.error; return; }
    if (code) this.discounts.consume(code);
    this.cart.submit({ ...this.details, customer: this.details.customer.trim(), phone: this.details.phone.trim(), address: this.details.address.trim() }, this.cart.subtotal() - quote.amount, code ? { code, amount: quote.amount } : null, this.paymentMethod || null);
    this.clearDiscount();
    this.details = { orderType: 'delivery', customer: '', phone: '', address: '' };
    this.paymentMethod = '';
    this.success = true;
  }
}
