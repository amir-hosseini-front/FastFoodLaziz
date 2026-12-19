import { Component, inject } from '@angular/core';
import { AdminOrdersService } from '../../api/admin-orders.service';
import { orderStatuses } from '../order-status';
import { KitchenOrderStatus } from '../../api/admin-kitchen.service';

@Component({
  selector: 'app-orders-statistics',
  templateUrl: './orders-statistics.component.html',
  styleUrl: './orders-statistics.component.css'
})
export class OrdersStatisticsComponent {
  readonly service = inject(AdminOrdersService);
  readonly statuses = orderStatuses;
  count(status: KitchenOrderStatus): number { return this.service.orders().filter(order => order.status === status).length; }
}
