import { Injectable, signal } from '@angular/core';

export interface SelectionOption { title: string; price: number; }
export interface SelectionGroup {
  identifier: number;
  title: string;
  selectionType: 'single' | 'multiple';
  maximumSelections: number;
  required: boolean;
  active: boolean;
  options: SelectionOption[];
}
export type SelectionGroupDraft = Omit<SelectionGroup, 'identifier'>;

@Injectable({ providedIn: 'root' })
export class AdminSelectionGroupsService {
  readonly groups = signal<SelectionGroup[]>([
    { identifier: 1, title: 'سایز پیتزا', selectionType: 'single', maximumSelections: 1, required: true, active: true, options: [{ title: 'کوچک', price: 0 }, { title: 'متوسط', price: 30000 }, { title: 'بزرگ', price: 60000 }] },
    { identifier: 2, title: 'نوع نان', selectionType: 'single', maximumSelections: 1, required: false, active: true, options: [{ title: 'نان معمولی', price: 0 }, { title: 'نان سبوس‌دار', price: 0 }] },
    { identifier: 3, title: 'مخلفات اضافه', selectionType: 'multiple', maximumSelections: 5, required: false, active: true, options: [{ title: 'قارچ', price: 20000 }, { title: 'پنیر اضافه', price: 30000 }] },
    { identifier: 4, title: 'نوع خمیر', selectionType: 'single', maximumSelections: 1, required: true, active: true, options: [{ title: 'خمیر کلاسیک (معمولی)', price: 0 }, { title: 'خمیر نازک و ترد', price: 0 }, { title: 'خمیر ضخیم', price: 0 }] }
  ]);

  save(draft: SelectionGroupDraft, identifier?: number): void {
    const copiedDraft = { ...draft, options: draft.options.map(option => ({ ...option })) };
    this.groups.update(groups => identifier === undefined
      ? [...groups, { ...copiedDraft, identifier: Math.max(0, ...groups.map(group => group.identifier)) + 1 }]
      : groups.map(group => group.identifier === identifier ? { ...group, ...copiedDraft } : group));
  }

  remove(identifier: number): void {
    this.groups.update(groups => groups.filter(group => group.identifier !== identifier));
  }
}
