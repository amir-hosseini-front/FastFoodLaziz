import { formatPersianDate, parsePersianDate } from './persian-date';

describe('تاریخ شمسی هزینه', () => {
  it('تاریخ شمسی را با رقم فارسی، عربی و انگلیسی تبدیل می‌کند', () => {
    expect(parsePersianDate('۱۴۰۵/۰۱/۰۱')).toBe('2026-03-21');
    expect(parsePersianDate('١٤٠٥/١/١')).toBe('2026-03-21');
    expect(parsePersianDate('1405/1/1')).toBe('2026-03-21');
    expect(formatPersianDate('2026-03-21')).toBe('۱۴۰۵/۰۱/۰۱');
  });

  it('تاریخ نامعتبر و روز آخر اسفند غیرکبیسه را رد می‌کند', () => {
    expect(parsePersianDate('۱۴۰۴/۱۲/۳۰')).toBeNull();
    expect(parsePersianDate('۱۴۰۳/۱۲/۳۰')).toBe('2025-03-20');
    expect(parsePersianDate('۱۴۰۵/۰۷/۳۱')).toBeNull();
  });
});
