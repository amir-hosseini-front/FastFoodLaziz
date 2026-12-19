import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AdminSettingsService } from '../../api/admin-settings.service';

@Component({ selector: 'app-restaurant-settings', imports: [FormsModule], templateUrl: './restaurant-settings.component.html', styleUrl: './restaurant-settings.component.css' })
export class RestaurantSettingsComponent {
  private readonly service = inject(AdminSettingsService);
  draft = { ...this.service.restaurant() };
  message = '';
  error = '';
  reset(): void { this.draft = { ...this.service.restaurant() }; this.message = ''; this.error = ''; }
  save(): void {
    if (!this.draft.name.trim() || !this.draft.phone.trim() || !this.draft.address.trim()) { this.error = 'نام، شماره تماس و آدرس را وارد کنید.'; return; }
    this.service.saveRestaurant({ ...this.draft, name: this.draft.name.trim() }); this.error = ''; this.message = 'تغییرات ذخیره شد.';
  }
  selectLogo(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/') || file.size > 2 * 1024 * 1024) { this.error = 'تصویری با حجم حداکثر ۲ مگابایت انتخاب کنید.'; input.value = ''; return; }
    const reader = new FileReader();
    reader.onload = () => { if (typeof reader.result === 'string') this.draft.logo = reader.result; };
    reader.readAsDataURL(file);
    this.error = '';
    input.value = '';
  }
}
