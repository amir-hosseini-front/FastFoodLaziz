import { AdminSettingsService } from './admin-settings.service';

describe('AdminSettingsService', () => {
  let service: AdminSettingsService;

  beforeEach(() => { service = new AdminSettingsService(); });

  it('keeps saved working hours separate from the editable draft', () => {
    const draft = service.hours().map(day => ({ ...day }));
    draft[0].start = '10:00';
    service.saveHours(draft);
    draft[0].start = '09:00';
    expect(service.hours()[0].start).toBe('10:00');
  });

  it('normalizes staff phone numbers and rejects duplicates', () => {
    expect(service.saveStaff({ identifier: 0, name: 'کاربر نمونه', phone: '۰۹۱۲۳۴۵۶۷۸۹', role: 'chef', active: true })).toBeFalse();
    expect(service.saveStaff({ identifier: 0, name: 'کاربر نمونه', phone: '۰۹۱۲۳۴۵۶۷۸۰', role: 'chef', active: true })).toBeTrue();
    expect(service.staff().at(-1)?.phone).toBe('09123456780');
  });
});
