import { Component, inject } from '@angular/core';
import { AdminSettingsService, StaffMember, StaffRole } from '../../api/admin-settings.service';
import { SettingsUserFormComponent } from '../settings-user-form/settings-user-form.component';

@Component({ selector: 'app-settings-users', imports: [SettingsUserFormComponent], templateUrl: './settings-users.component.html', styleUrl: './settings-users.component.css' })
export class SettingsUsersComponent {
  readonly service = inject(AdminSettingsService);
  editing: StaffMember | null = null;
  formOpen = false;
  error = '';
  deleting: StaffMember | null = null;
  roleName(role: StaffRole): string { return { manager: 'مدیر', cashier: 'صندوق‌دار', chef: 'آشپز' }[role]; }
  openForm(member: StaffMember | null = null): void { this.editing = member; this.error = ''; this.formOpen = true; }
  save(member: StaffMember): void {
    if (!this.service.saveStaff(member)) { this.error = 'نام و شماره موبایل معتبر و غیرتکراری وارد کنید.'; return; }
    this.formOpen = false;
  }
  remove(): void { if (this.deleting) this.service.removeStaff(this.deleting.identifier); this.deleting = null; }
}
