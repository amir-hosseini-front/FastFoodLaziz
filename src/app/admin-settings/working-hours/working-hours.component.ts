import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AdminSettingsService } from '../../api/admin-settings.service';

@Component({ selector: 'app-working-hours', imports: [FormsModule], templateUrl: './working-hours.component.html', styleUrl: './working-hours.component.css' })
export class WorkingHoursComponent {
  private readonly service = inject(AdminSettingsService);
  days = this.service.hours().map(day => ({ ...day }));
  message = '';
  error = '';
  save(): void {
    if (this.days.some(day => day.open && (!day.start || !day.end || day.end <= day.start))) { this.error = 'ساعت پایان هر روز باز باید بعد از ساعت شروع همان روز باشد.'; return; }
    this.service.saveHours(this.days); this.error = ''; this.message = 'ساعات کاری ذخیره شد.';
  }
}
