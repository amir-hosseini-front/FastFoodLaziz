import { Injectable, signal } from '@angular/core';
import { SelectionGroup } from './admin-selection-groups.service';

export interface ExtraItem {
  identifier: number;
  title: string;
  price: number;
  active: boolean;
  productIdentifiers: number[];
}
export type ExtraItemDraft = Omit<ExtraItem, 'identifier'>;

@Injectable({ providedIn: 'root' })
export class AdminExtraItemsService {
  readonly items = signal<ExtraItem[]>([
    { identifier: 1, title: 'قارچ', price: 20000, active: true, productIdentifiers: [1, 2, 3, 4, 5] },
    { identifier: 2, title: 'پنیر اضافه', price: 30000, active: true, productIdentifiers: [1, 2, 3, 4, 5] }
  ]);
  private nextIdentifier = 3;

  save(draft: ExtraItemDraft, identifier?: number): void {
    const copiedDraft = { ...draft, productIdentifiers: [...draft.productIdentifiers] };
    this.items.update(items => identifier === undefined
      ? [...items, { ...copiedDraft, identifier: this.nextIdentifier++ }]
      : items.map(item => item.identifier === identifier ? { ...item, ...copiedDraft } : item));
  }

  remove(identifier: number): void {
    this.items.update(items => items.filter(item => item.identifier !== identifier));
  }

  groupForProduct(identifier: number): SelectionGroup | null {
    const options = this.items().filter(item => item.active && item.productIdentifiers.includes(identifier))
      .map(item => ({ title: item.title, price: item.price }));
    return options.length ? { identifier: -1, title: 'مخلفات اضافه', selectionType: 'multiple', maximumSelections: options.length, required: false, active: true, options } : null;
  }
}
