import { AdminDiscountsService } from './admin-discounts.service';

describe('AdminDiscountsService', () => {
  let service: AdminDiscountsService;

  beforeEach(() => {
    service = new AdminDiscountsService();
    spyOn(service, 'today').and.returnValue('2026-12-18');
  });

  it('applies the percentage cap and enforces the minimum', () => {
    expect(service.quote('laziz20', 100000).error).toContain('حداقل');
    expect(service.quote('laziz20', 500000)).toEqual({ amount: 50000, error: '' });
  });

  it('never discounts more than the subtotal', () => {
    expect(service.save({ code: 'FIXED', type: 'fixed', value: 50000, minimum: 0, maximum: null, expiry: '', limit: null, active: true })).toBeTrue();
    expect(service.quote('fixed', 20000).amount).toBe(20000);
  });

  it('blocks expired, inactive and exhausted codes', () => {
    expect(service.quote('WELCOME30', 300000).error).not.toBe('');
    expect(service.quote('FOOD15', 300000).error).not.toBe('');
    expect(service.save({ code: 'ONCE', type: 'fixed', value: 1000, minimum: 0, maximum: null, expiry: '', limit: 1, active: true })).toBeTrue();
    service.consume('ONCE');
    expect(service.quote('ONCE', 300000).error).not.toBe('');
  });

  it('rejects duplicate codes regardless of case', () => {
    expect(service.save({ code: 'laziz20', type: 'fixed', value: 1000, minimum: 0, maximum: null, expiry: '', limit: null, active: true })).toBeFalse();
  });
});
