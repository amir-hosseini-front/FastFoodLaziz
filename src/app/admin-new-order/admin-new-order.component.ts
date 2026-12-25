import { Component, inject } from '@angular/core';
import { AdminProduct } from '../api/admin-products.service';
import { AdminSelectionGroupsService } from '../api/admin-selection-groups.service';
import { AdminExtraItemsService } from '../api/admin-extra-items.service';
import { AdminNewOrderService, OrderSelection } from '../api/admin-new-order.service';
import { AdminDiscountsService } from '../api/admin-discounts.service';
import { AdminIconsComponent } from '../admin-dashboard/admin-icons/admin-icons.component';
import { CartIconComponent } from '../cart-icon/cart-icon.component';
import { AdminSidebarComponent } from '../admin-dashboard/admin-sidebar/admin-sidebar.component';
import { AdminMobileHeaderComponent } from '../admin-dashboard/admin-mobile-header/admin-mobile-header.component';
import { OrderCatalogComponent } from './order-catalog/order-catalog.component';
import { OrderCartComponent } from './order-cart/order-cart.component';
import { OrderProductOptionsComponent } from './order-product-options/order-product-options.component';

@Component({
  selector: 'app-admin-new-order',
  imports: [AdminIconsComponent, AdminSidebarComponent, AdminMobileHeaderComponent, OrderCatalogComponent, OrderCartComponent, OrderProductOptionsComponent, CartIconComponent],
  templateUrl: './admin-new-order.component.html',
  styleUrl: './admin-new-order.component.css'
})
export class AdminNewOrderComponent {
  readonly cart = inject(AdminNewOrderService);
  readonly discounts = inject(AdminDiscountsService);
  readonly groupsService = inject(AdminSelectionGroupsService);
  readonly extraItems = inject(AdminExtraItemsService);
  menuOpen = false;
  cartOpen = false;
  selectedProduct: AdminProduct | null = null;

  get cartTotal(): number {
    const code = this.cart.appliedDiscountCode();
    return this.cart.subtotal() - (code ? this.discounts.quote(code, this.cart.subtotal()).amount : 0);
  }

  chooseProduct(product: AdminProduct): void {
    const hasGroups = this.groupsService.groups().some(group => group.active && product.selectionGroupIdentifiers.includes(group.identifier));
    if (hasGroups || this.extraItems.groupForProduct(product.identifier)) this.selectedProduct = product;
    else this.cart.add(product, []);
  }

  addProduct(selections: OrderSelection[]): void {
    if (this.selectedProduct) this.cart.add(this.selectedProduct, selections);
    this.selectedProduct = null;
  }
}
