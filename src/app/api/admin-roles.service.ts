import { Injectable, signal } from '@angular/core';
import { StaffRole } from './admin-settings.service';

export type PermissionAction = 'view' | 'create' | 'edit';
export interface RolePermission {
  section: string;
  title: string;
  icon: string;
  view: boolean;
  create: boolean;
  edit: boolean;
}

const sections = [
  { section: 'dashboard', title: 'داشبورد', icon: 'home' },
  { section: 'orders', title: 'سفارش‌ها', icon: 'clipboard' },
  { section: 'register', title: 'صندوق', icon: 'database' },
  { section: 'menu', title: 'منو', icon: 'utensils' },
  { section: 'kitchen', title: 'آشپزخانه', icon: 'chef' },
  { section: 'reports', title: 'گزارش‌ها', icon: 'chart' },
  { section: 'settings', title: 'تنظیمات', icon: 'settings' }
];

function initialPermissions(role: StaffRole): RolePermission[] {
  return sections.map(section => ({
    ...section,
    view: role === 'manager' || (role === 'cashier' && section.section !== 'settings') || (role === 'chef' && ['orders', 'menu', 'kitchen'].includes(section.section)),
    create: role === 'manager' || (role === 'cashier' && ['orders', 'register'].includes(section.section)),
    edit: role === 'manager' || (role === 'cashier' && section.section === 'orders') || (role === 'chef' && section.section === 'kitchen')
  }));
}

@Injectable({ providedIn: 'root' })
export class AdminRolesService {
  private readonly permissions = signal<Record<StaffRole, RolePermission[]>>({
    manager: initialPermissions('manager'),
    cashier: initialPermissions('cashier'),
    chef: initialPermissions('chef')
  });

  getPermissions(role: StaffRole): RolePermission[] {
    return this.permissions()[role].map(permission => ({ ...permission }));
  }

  savePermissions(role: StaffRole, permissions: RolePermission[]): void {
    this.permissions.update(current => ({ ...current, [role]: permissions.map(permission => ({ ...permission })) }));
  }
}
