import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AdminSettingsService } from '../../api/admin-settings.service';

@Component({ selector: 'app-order-settings', imports: [FormsModule], templateUrl: './order-settings.component.html', styleUrl: './order-settings.component.css' })
export class OrderSettingsComponent {
  private readonly service = inject(AdminSettingsService);
  draft = { ...this.service.orders() };
  message = '';
  error = '';
  save(): void {
    if (!this.draft.dineIn && !this.draft.takeaway && !this.draft.delivery) { this.error = 'حداقل یک روش سفارش را فعال کنید.'; return; }
    if (![this.draft.deliveryFee, this.draft.minimumOrder, this.draft.preparationMinutes].every(value => Number.isFinite(value) && value >= 0) || !this.draft.preparationMinutes) { this.error = 'مقادیر را به‌درستی وارد کنید.'; return; }
    this.service.saveOrders(this.draft); this.error = ''; this.message = 'تغییرات ذخیره شد.';
  }
}
