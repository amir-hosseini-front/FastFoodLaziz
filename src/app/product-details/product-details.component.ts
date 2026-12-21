import { Location } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { SelectionGroup, SelectionOption } from '../api/admin-selection-groups.service';
import { CartSelection, MenuService } from '../api/menu.service';
import { CartIconComponent } from '../cart-icon/cart-icon.component';

@Component({ selector: 'app-product-details', imports: [FormsModule, RouterLink, CartIconComponent], templateUrl: './product-details.component.html', styleUrl: './product-details.component.css' })
export class ProductDetailsComponent {
  readonly menu = inject(MenuService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly location = inject(Location);
  private readonly hasPreviousPage = !!this.router.getCurrentNavigation()?.previousNavigation;
  readonly identifier = this.route.snapshot.paramMap.get('identifier') ?? '';
  readonly product = this.menu.products.find(item => item.identifier === this.identifier);
  readonly groups = this.menu.groupsForProduct(this.identifier);
  readonly selectedOptions: Partial<Record<number, number[]>> = Object.fromEntries(
    this.groups.filter(group => group.required && group.options.length > 0).map(group => [group.identifier, [0]])
  );
  quantity = 1;
  note = '';
  attempted = false;

  isSelected(group: SelectionGroup, optionIndex: number): boolean { return (this.selectedOptions[group.identifier] ?? []).includes(optionIndex); }
  selectOption(group: SelectionGroup, optionIndex: number): void {
    const selected = this.selectedOptions[group.identifier] ?? [];
    if (group.selectionType === 'single') { this.selectedOptions[group.identifier] = [optionIndex]; return; }
    if (selected.includes(optionIndex)) this.selectedOptions[group.identifier] = selected.filter(index => index !== optionIndex);
    else if (selected.length < group.maximumSelections) this.selectedOptions[group.identifier] = [...selected, optionIndex];
  }
  get selections(): CartSelection[] {
    return this.groups.flatMap(group => (this.selectedOptions[group.identifier] ?? []).map(index => ({ group: group.title, option: group.options[index].title, price: group.options[index].price })));
  }
  get unitPrice(): number { return (this.product?.price ?? 0) + this.selections.reduce((total, selection) => total + selection.price, 0); }
  formatPrice(price: number): string { return new Intl.NumberFormat('fa-IR').format(price); }
  optionDisabled(group: SelectionGroup, option: SelectionOption, optionIndex: number): boolean {
    return group.selectionType === 'multiple' && !this.isSelected(group, optionIndex) && (this.selectedOptions[group.identifier]?.length ?? 0) >= group.maximumSelections;
  }
  addToCart(): void {
    this.attempted = true;
    if (!this.product || this.groups.some(group => group.required && !(this.selectedOptions[group.identifier]?.length))) return;
    this.menu.addToCart(this.identifier, this.quantity, this.selections, this.note.trim());
    if (this.hasPreviousPage) this.location.back();
    else this.router.navigate(['/menu']);
  }
}
