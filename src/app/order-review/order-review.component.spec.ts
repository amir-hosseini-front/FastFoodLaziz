import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { MenuService } from '../api/menu.service';
import { OrderHistoryService } from '../api/order-history.service';
import { OrderReviewComponent } from './order-review.component';

describe('customer cart review', () => {
  let component: OrderReviewComponent;
  let menu: MenuService;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    menu = TestBed.inject(MenuService);
    component = TestBed.runInInjectionContext(() => new OrderReviewComponent());
    menu.addToCart(menu.products[0].identifier, 1, [], '');
  });

  it('recalculates discount and delivery for the chosen receipt method', () => {
    component.discountInput = 'OFF50000';
    component.applyDiscount();
    expect(component.total).toBe(menu.totalPrice - 50000 + 30000);
    component.receiptMethod = 'takeaway';
    expect(component.total).toBe(menu.totalPrice - 50000);
    menu.changeCartQuantity(menu.availableCartItems[0].identifier, -1);
    expect(component.discountQuote.error).toBeTruthy();
    expect(component.discountQuote.amount).toBe(0);
  });

  it('retains checkout choices during navigation and resets them with the cart', () => {
    component.receiptMethod = 'dine-in';
    component.discountInput = 'OFF50000';
    component.applyDiscount();
    const returnedComponent = TestBed.runInInjectionContext(() => new OrderReviewComponent());
    expect(returnedComponent.receiptMethod).toBe('dine-in');
    expect(returnedComponent.appliedDiscountCode).toBe('OFF50000');
    menu.clearCart();
    expect(returnedComponent.receiptMethod).toBe('delivery');
    expect(returnedComponent.appliedDiscountCode).toBe('');
  });

  it('includes the saved discount when calculating an order total', () => {
    const history = TestBed.inject(OrderHistoryService);
    expect(history.total({ identifier: '1', date: '', time: '', status: 'preparing', address: '', items: [{ productIdentifier: '1', title: '', quantity: 2, price: 100000, image: '' }], deliveryFee: 30000, discountAmount: 50000 })).toBe(180000);
  });
});
