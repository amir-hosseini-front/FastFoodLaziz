import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AdminOrdersService, ManagedOrder } from '../api/admin-orders.service';
import { KitchenOrderStatus } from '../api/admin-kitchen.service';
import { AdminIconsComponent } from '../admin-dashboard/admin-icons/admin-icons.component';
import { AdminSidebarComponent } from '../admin-dashboard/admin-sidebar/admin-sidebar.component';
import { AdminMobileHeaderComponent } from '../admin-dashboard/admin-mobile-header/admin-mobile-header.component';
import { OrdersStatisticsComponent } from './orders-statistics/orders-statistics.component';
import { OrdersListComponent } from './orders-list/orders-list.component';
import { OrderDetailsComponent } from './order-details/order-details.component';
import { orderStatuses } from './order-status';

@Component({
  selector: 'app-admin-orders',
  imports: [FormsModule, AdminIconsComponent, AdminSidebarComponent, AdminMobileHeaderComponent, OrdersStatisticsComponent, OrdersListComponent, OrderDetailsComponent],
  templateUrl: './admin-orders.component.html',
  styleUrl: './admin-orders.component.css'
})
export class AdminOrdersComponent {
  readonly service = inject(AdminOrdersService);
  readonly statuses = orderStatuses;
  readonly search = signal('');
  readonly status = signal('all');
  readonly source = signal('all');
  readonly delivery = signal('all');
  readonly sources = computed(() => [...new Set(this.service.orders().map(order => order.source))]);
  readonly deliveries = computed(() => [...new Set(this.service.orders().map(order => order.delivery))]);
  readonly filteredOrders = computed(() => this.service.orders().filter(order =>
    (order.number.includes(this.search().trim()) || order.customer.includes(this.search().trim())) &&
    (this.status() === 'all' || order.status === this.status()) &&
    (this.source() === 'all' || order.source === this.source()) &&
    (this.delivery() === 'all' || order.delivery === this.delivery())));
  readonly selectedIdentifier = signal<string | null>(null);
  readonly selectedOrder = computed(() => this.service.orders().find(order => order.identifier === this.selectedIdentifier()) ?? null);
  menuOpen = false;

  selectOrder(order: ManagedOrder): void { this.selectedIdentifier.set(order.identifier); }
  changeStatus(status: KitchenOrderStatus): void {
    const identifier = this.selectedIdentifier();
    if (identifier) this.service.kitchen.setStatus(identifier, status);
  }
}
