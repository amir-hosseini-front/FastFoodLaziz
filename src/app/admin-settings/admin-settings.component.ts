import { Component } from '@angular/core';
import { AdminIconsComponent } from '../admin-dashboard/admin-icons/admin-icons.component';
import { AdminSidebarComponent } from '../admin-dashboard/admin-sidebar/admin-sidebar.component';
import { AdminMobileHeaderComponent } from '../admin-dashboard/admin-mobile-header/admin-mobile-header.component';
import { RestaurantSettingsComponent } from './restaurant-settings/restaurant-settings.component';
import { OrderSettingsComponent } from './order-settings/order-settings.component';
import { WorkingHoursComponent } from './working-hours/working-hours.component';
import { SettingsUsersComponent } from './settings-users/settings-users.component';

@Component({ selector: 'app-admin-settings', imports: [AdminIconsComponent, AdminSidebarComponent, AdminMobileHeaderComponent, RestaurantSettingsComponent, OrderSettingsComponent, WorkingHoursComponent, SettingsUsersComponent], templateUrl: './admin-settings.component.html', styleUrl: './admin-settings.component.css' })
export class AdminSettingsComponent {
  menuOpen = false;
  selectedTab: 'restaurant' | 'orders' | 'hours' | 'users' = 'restaurant';
}
