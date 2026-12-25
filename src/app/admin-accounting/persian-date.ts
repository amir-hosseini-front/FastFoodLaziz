const persianCalendar = new Intl.DateTimeFormat('en-US-u-ca-persian-nu-latn', {
  year: 'numeric', month: '2-digit', day: '2-digit', timeZone: 'UTC'
});

function persianDateParts(date: Date): string {
  const parts = persianCalendar.formatToParts(date);
  const value = (type: string) => parts.find(part => part.type === type)?.value ?? '';
  return `${value('year').padStart(4, '0')}/${value('month')}/${value('day')}`;
}

export function formatPersianDate(gregorianDate: string): string {
  const [year, month, day] = gregorianDate.split('-').map(Number);
  return persianDateParts(new Date(Date.UTC(year, month - 1, day))).replace(/\d/g, digit => '۰۱۲۳۴۵۶۷۸۹'[Number(digit)]);
}

export function parsePersianDate(input: string): string | null {
  const normalized = input.trim().replace(/[۰-۹٠-٩]/g, digit => {
    const persianIndex = '۰۱۲۳۴۵۶۷۸۹'.indexOf(digit);
    return String(persianIndex >= 0 ? persianIndex : '٠١٢٣٤٥٦٧٨٩'.indexOf(digit));
  });
  const match = /^(\d{4})\/(\d{1,2})\/(\d{1,2})$/.exec(normalized);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (year < 1200 || year > 1600 || month < 1 || month > 12 || day < 1 || day > 31) return null;
  const target = `${year}/${String(month).padStart(2, '0')}/${String(day).padStart(2, '0')}`;
  let lowerDay = Math.floor(Date.UTC(year + 620, 0, 1) / 86400000);
  let upperDay = Math.floor(Date.UTC(year + 623, 0, 1) / 86400000);
  while (lowerDay <= upperDay) {
    const middleDay = Math.floor((lowerDay + upperDay) / 2);
    const date = new Date(middleDay * 86400000);
    const formatted = persianDateParts(date);
    if (formatted === target) return date.toISOString().slice(0, 10);
    if (formatted < target) lowerDay = middleDay + 1;
    else upperDay = middleDay - 1;
  }
  return null;
}
