import { TestBed } from '@angular/core/testing';
import { AdminExtraItemsService } from './admin-extra-items.service';
import { MenuService } from './menu.service';

describe('AdminExtraItemsService', () => {
  let extraItems: AdminExtraItemsService;
  let menu: MenuService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    extraItems = TestBed.inject(AdminExtraItemsService);
    menu = TestBed.inject(MenuService);
  });

  it('shows active extras only on assigned products and updates their price', () => {
    extraItems.save({ title: 'زیتون', price: 15000, active: true, productIdentifiers: [1, 4] });
    const item = extraItems.items().find(entry => entry.title === 'زیتون')!;
    expect(menu.groupsForProduct('1').find(group => group.identifier === -1)?.options).toContain({ title: 'زیتون', price: 15000 });
    expect(menu.groupsForProduct('4').find(group => group.identifier === -1)?.options).toContain({ title: 'زیتون', price: 15000 });
    expect(menu.groupsForProduct('2').find(group => group.identifier === -1)?.options.some(option => option.title === 'زیتون')).toBeFalse();
    extraItems.save({ title: 'زیتون', price: 18000, active: true, productIdentifiers: [4] }, item.identifier);
    expect(menu.groupsForProduct('1').find(group => group.identifier === -1)?.options.some(option => option.title === 'زیتون')).toBeFalse();
    expect(menu.groupsForProduct('4').find(group => group.identifier === -1)?.options).toContain({ title: 'زیتون', price: 18000 });
    extraItems.save({ title: 'زیتون', price: 18000, active: false, productIdentifiers: [4] }, item.identifier);
    expect(menu.groupsForProduct('4').find(group => group.identifier === -1)?.options.some(option => option.title === 'زیتون')).toBeFalse();
  });
});
