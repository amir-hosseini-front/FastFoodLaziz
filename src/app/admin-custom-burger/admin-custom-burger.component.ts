import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CustomBurgerIngredient, CustomBurgerService } from '../api/custom-burger.service';
import { AdminIconsComponent } from '../admin-dashboard/admin-icons/admin-icons.component';
import { AdminMobileHeaderComponent } from '../admin-dashboard/admin-mobile-header/admin-mobile-header.component';
import { AdminSidebarComponent } from '../admin-dashboard/admin-sidebar/admin-sidebar.component';

@Component({ selector: 'app-admin-custom-burger', imports: [FormsModule, AdminIconsComponent, AdminMobileHeaderComponent, AdminSidebarComponent], templateUrl: './admin-custom-burger.component.html', styleUrl: './admin-custom-burger.component.css' })
export class AdminCustomBurgerComponent {
  readonly customBurger = inject(CustomBurgerService);
  menuOpen = false;
  editingIngredient: CustomBurgerIngredient | null = null;
  price: number | null = null;
  unitAmount: number | null = null;
  active = true;
  error = '';
  savedMessage = '';
  edit(ingredient: CustomBurgerIngredient): void {
    this.editingIngredient = ingredient;
    this.price = ingredient.price;
    this.unitAmount = ingredient.unitAmount;
    this.active = ingredient.active;
    this.error = '';
    this.savedMessage = '';
  }
  save(): void {
    if (!this.editingIngredient || this.price === null || this.unitAmount === null || !this.customBurger.updateIngredient(this.editingIngredient.identifier, this.price, this.active, this.unitAmount)) {
      this.error = 'قیمت را نامنفی و مقدار هر واحد را عدد صحیح مثبت وارد کنید.';
      return;
    }
    this.savedMessage = `تغییرات ${this.editingIngredient.title} ذخیره شد.`;
    this.editingIngredient = null;
  }
  formatNumber(value: number): string { return new Intl.NumberFormat('fa-IR').format(value); }
}
