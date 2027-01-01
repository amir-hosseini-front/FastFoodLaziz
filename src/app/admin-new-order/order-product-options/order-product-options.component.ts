import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { AdminProduct } from '../../api/admin-products.service';
import { AdminSelectionGroupsService, SelectionGroup } from '../../api/admin-selection-groups.service';
import { OrderSelection } from '../../api/admin-new-order.service';
import { AdminExtraItemsService } from '../../api/admin-extra-items.service';

@Component({
  selector: 'app-order-product-options',
  templateUrl: './order-product-options.component.html',
  styleUrl: './order-product-options.component.css'
})
export class OrderProductOptionsComponent {
  readonly groupsService = inject(AdminSelectionGroupsService);
  readonly extraItems = inject(AdminExtraItemsService);
  @Input({ required: true }) product!: AdminProduct;
  @Output() closeDialog = new EventEmitter<void>();
  @Output() addProduct = new EventEmitter<OrderSelection[]>();
  selected: Record<number, number[] | undefined> = {};

  get groups(): SelectionGroup[] {
    const groups = this.groupsService.groups().filter(group => group.active && this.product.selectionGroupIdentifiers.includes(group.identifier));
    const extras = this.extraItems.groupForProduct(this.product.identifier);
    return extras ? [...groups, extras] : groups;
  }

  toggle(group: SelectionGroup, optionIndex: number): void {
    const current = this.selected[group.identifier] ?? [];
    if (group.selectionType === 'single') {
      this.selected = { ...this.selected, [group.identifier]: current.includes(optionIndex) ? [] : [optionIndex] };
    } else if (current.includes(optionIndex)) {
      this.selected = { ...this.selected, [group.identifier]: current.filter(index => index !== optionIndex) };
    } else if (current.length < group.maximumSelections) {
      this.selected = { ...this.selected, [group.identifier]: [...current, optionIndex] };
    }
  }

  get valid(): boolean { return this.groups.every(group => !group.required || (this.selected[group.identifier]?.length ?? 0) > 0); }
  get total(): number { return this.product.price + this.selections.reduce((total, selection) => total + selection.price, 0); }
  get selections(): OrderSelection[] {
    return this.groups.flatMap(group => (this.selected[group.identifier] ?? []).map(index => ({ groupIdentifier: group.identifier, group: group.title, option: group.options[index].title, price: group.options[index].price })));
  }
}
