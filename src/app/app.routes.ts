import { Routes } from '@angular/router';
import { MenuComponent } from './menu/menu.component';
import { AuthenticationComponent } from './authentication/authentication.component';
import { OrderReviewComponent } from './order-review/order-review.component';
import { ProfileComponent } from './profile/profile.component';
import { OrderHistoryComponent } from './order-history/order-history.component';
import { OrderSuccessComponent } from './order-success/order-success.component';
import { AdminDashboardComponent } from './admin-dashboard/admin-dashboard.component';
import { AdminCategoriesComponent } from './admin-categories/admin-categories.component';
import { AdminSelectionGroupsComponent } from './admin-selection-groups/admin-selection-groups.component';
import { AdminExtraItemsComponent } from './admin-extra-items/admin-extra-items.component';
import { AdminProductsComponent } from './admin-products/admin-products.component';
import { AdminNewOrderComponent } from './admin-new-order/admin-new-order.component';
import { AdminKitchenComponent } from './admin-kitchen/admin-kitchen.component';
import { AdminOrdersComponent } from './admin-orders/admin-orders.component';
import { AdminCustomersComponent } from './admin-customers/admin-customers.component';
import { AdminDiscountsComponent } from './admin-discounts/admin-discounts.component';
import { AdminReportsComponent } from './admin-reports/admin-reports.component';
import { AdminAccountingComponent } from './admin-accounting/admin-accounting.component';
import { AdminSettingsComponent } from './admin-settings/admin-settings.component';
import { AdminRolesComponent } from './admin-roles/admin-roles.component';
import { ProductDetailsComponent } from './product-details/product-details.component';
import { CustomFoodChoiceComponent } from './custom-food-choice/custom-food-choice.component';
import { CustomPizzaComponent } from './custom-pizza/custom-pizza.component';
import { AdminCustomPizzaComponent } from './admin-custom-pizza/admin-custom-pizza.component';

export const routes: Routes = [
  { path: 'admin', component: AdminDashboardComponent },
  { path: 'admin/categories', component: AdminCategoriesComponent },
  { path: 'admin/selection-groups', component: AdminSelectionGroupsComponent },
  { path: 'admin/extra-items', component: AdminExtraItemsComponent },
  { path: 'admin/custom-pizza', component: AdminCustomPizzaComponent },
  { path: 'admin/custom-burger', loadComponent: () => import('./admin-custom-burger/admin-custom-burger.component').then(module => module.AdminCustomBurgerComponent) },
  { path: 'admin/products', component: AdminProductsComponent },
  { path: 'admin/new-order', component: AdminNewOrderComponent },
  { path: 'admin/kitchen', component: AdminKitchenComponent },
  { path: 'admin/orders', component: AdminOrdersComponent },
  { path: 'admin/customers', component: AdminCustomersComponent },
  { path: 'admin/discounts', component: AdminDiscountsComponent },
  { path: 'admin/reports', component: AdminReportsComponent },
  { path: 'admin/accounting', component: AdminAccountingComponent },
  { path: 'admin/settings', component: AdminSettingsComponent },
  { path: 'admin/roles', component: AdminRolesComponent },
  { path: '', component: MenuComponent, data: { page: 'home' } },
  { path: 'menu', component: MenuComponent, data: { page: 'menu' } },
  { path: 'custom-food', component: CustomFoodChoiceComponent },
  { path: 'custom-food/pizza', component: CustomPizzaComponent },
  { path: 'custom-food/burger', loadComponent: () => import('./custom-burger/custom-burger.component').then(module => module.CustomBurgerComponent) },
  { path: 'products/:identifier', component: ProductDetailsComponent },
  { path: 'extras', component: MenuComponent, data: { page: 'extras' } },
  { path: 'authentication', component: AuthenticationComponent },
  { path: 'order-review', component: OrderReviewComponent },
  { path: 'order-success/:identifier', component: OrderSuccessComponent },
  { path: 'profile', component: ProfileComponent },
  { path: 'profile/orders', component: OrderHistoryComponent },
  { path: 'profile/orders/:identifier', component: OrderHistoryComponent },
  { path: 'profile/:section', component: ProfileComponent },
  { path: '**', redirectTo: '' }
];
