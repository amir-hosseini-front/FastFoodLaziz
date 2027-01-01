import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CustomPizzaIngredient, CustomPizzaService } from '../api/custom-pizza.service';
import { AdminIconsComponent } from '../admin-dashboard/admin-icons/admin-icons.component';
import { AdminMobileHeaderComponent } from '../admin-dashboard/admin-mobile-header/admin-mobile-header.component';
import { AdminSidebarComponent } from '../admin-dashboard/admin-sidebar/admin-sidebar.component';

@Component({
  selector: 'app-admin-custom-pizza',
  imports: [FormsModule, AdminIconsComponent, AdminMobileHeaderComponent, AdminSidebarComponent],
  templateUrl: './admin-custom-pizza.component.html',
  styleUrl: './admin-custom-pizza.component.css'
})
export class AdminCustomPizzaComponent {
  readonly customPizza = inject(CustomPizzaService);
  menuOpen = false;
  editingIngredient: CustomPizzaIngredient | null = null;
  price: number | null = null;
  unitAmount: number | null = null;
  active = true;
  error = '';
  savedMessage = '';

  edit(ingredient: CustomPizzaIngredient): void {
    this.editingIngredient = ingredient;
    this.price = ingredient.price;
    this.unitAmount = ingredient.unitAmount;
    this.active = ingredient.active;
    this.error = '';
    this.savedMessage = '';
  }

  save(): void {
    if (!this.editingIngredient || this.price === null || this.unitAmount === null || !this.customPizza.updateIngredient(this.editingIngredient.identifier, this.price, this.active, this.unitAmount)) {
      this.error = 'قیمت را نامنفی و مقدار هر واحد را عدد صحیح مثبت وارد کنید.';
      return;
    }
    this.savedMessage = `تغییرات ${this.editingIngredient.title} ذخیره شد.`;
    this.editingIngredient = null;
  }

  formatPrice(price: number): string { return new Intl.NumberFormat('fa-IR').format(price); }
}
