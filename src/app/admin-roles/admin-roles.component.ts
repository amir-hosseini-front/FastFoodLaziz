import { Component, inject } from '@angular/core';
import { AdminIconsComponent } from '../admin-dashboard/admin-icons/admin-icons.component';
import { AdminSidebarComponent } from '../admin-dashboard/admin-sidebar/admin-sidebar.component';
import { AdminMobileHeaderComponent } from '../admin-dashboard/admin-mobile-header/admin-mobile-header.component';
import { AdminRolesService, RolePermission } from '../api/admin-roles.service';
import { StaffRole } from '../api/admin-settings.service';
import { RolePermissionsComponent } from './role-permissions/role-permissions.component';

@Component({
  selector: 'app-admin-roles',
  imports: [AdminIconsComponent, AdminSidebarComponent, AdminMobileHeaderComponent, RolePermissionsComponent],
  templateUrl: './admin-roles.component.html',
  styleUrl: './admin-roles.component.css'
})
export class AdminRolesComponent {
  private readonly service = inject(AdminRolesService);
  readonly roles: { value: StaffRole; title: string }[] = [
    { value: 'manager', title: 'مدیر' },
    { value: 'cashier', title: 'صندوق‌دار' },
    { value: 'chef', title: 'آشپز' }
  ];
  readonly drafts: Record<StaffRole, RolePermission[]> = {
    manager: this.service.getPermissions('manager'),
    cashier: this.service.getPermissions('cashier'),
    chef: this.service.getPermissions('chef')
  };
  selectedRole: StaffRole = 'cashier';
  menuOpen = false;
  savedMessage = '';

  selectRole(role: StaffRole): void { this.selectedRole = role; this.savedMessage = ''; }
  roleTitle(): string { return this.roles.find(role => role.value === this.selectedRole)?.title ?? ''; }
  save(): void {
    this.service.savePermissions(this.selectedRole, this.drafts[this.selectedRole]);
    this.savedMessage = 'تغییرات این نقش ذخیره شد.';
  }
  reset(): void { this.drafts[this.selectedRole] = this.service.getPermissions(this.selectedRole); this.savedMessage = ''; }
}
