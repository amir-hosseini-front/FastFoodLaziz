import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { OrderHistoryService, SampleOrder } from '../api/order-history.service';
import { OrderHistoryComponent } from './order-history.component';

describe('order history', () => {
  it('groups orders by current and past status and maps their tracking stages', () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const history = TestBed.inject(OrderHistoryService);
    const component = TestBed.runInInjectionContext(() => new OrderHistoryComponent());
    const order: SampleOrder = { identifier: '1', date: '', time: '', status: 'preparing', address: '', items: [] };
    history.orders.set([order, { ...order, identifier: '2', status: 'delivery' }, { ...order, identifier: '3', status: 'delivered' }, { ...order, identifier: '4', status: 'cancelled' }]);

    expect(component.visibleOrders.map(item => item.identifier)).toEqual(['1', '2']);
    component.orderFilter = 'past';
    expect(component.visibleOrders.map(item => item.identifier)).toEqual(['3', '4']);
    expect(component.stageIndex('preparing')).toBe(1);
    expect(component.stageIndex('delivery')).toBe(2);
    expect(component.stageIndex('delivered')).toBe(3);
  });
});
