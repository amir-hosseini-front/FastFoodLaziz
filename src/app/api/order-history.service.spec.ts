import { PLATFORM_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { OrderHistoryService, SampleOrder } from './order-history.service';

describe('OrderHistoryService', () => {
  let history: OrderHistoryService;
  const order: SampleOrder = { identifier: 'test-order', date: 'نمونه', time: '۱۲:۰۰', status: 'preparing', address: 'آدرس نمونه', deliveryFee: 30000, items: [{ productIdentifier: 'classic-burger', title: 'برگر', quantity: 2, price: 149000, image: '🍔' }] };

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [{ provide: PLATFORM_ID, useValue: 'server' }] });
    history = TestBed.inject(OrderHistoryService);
    history.load('09123456789');
  });

  it('includes delivery in the total and adds the order', () => {
    history.add(order);
    expect(history.total(order)).toBe(328000);
    expect(history.orders()[0].identifier).toBe('test-order');
  });

  it('only cancels orders in preparation', () => {
    history.add(order);
    history.cancel('test-order');
    history.cancel('37497');
    expect(history.orders().find(item => item.identifier === 'test-order')?.status).toBe('cancelled');
    expect(history.orders().find(item => item.identifier === '37497')?.status).toBe('delivered');
  });
});
