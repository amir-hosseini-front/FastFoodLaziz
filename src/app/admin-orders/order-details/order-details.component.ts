import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ManagedOrder } from '../../api/admin-orders.service';
import { KitchenOrderStatus } from '../../api/admin-kitchen.service';
import { orderStatuses } from '../order-status';
import { AdminNewOrderService } from '../../api/admin-new-order.service';

@Component({
  selector: 'app-order-details',
  imports: [FormsModule],
  templateUrl: './order-details.component.html',
  styleUrl: './order-details.component.css'
})
export class OrderDetailsComponent {
  @Input({ required: true }) order!: ManagedOrder;
  @Output() closeDetails = new EventEmitter<void>();
  @Output() statusChange = new EventEmitter<KitchenOrderStatus>();
  readonly statuses = orderStatuses;
  private readonly newOrders = inject(AdminNewOrderService);
  paymentMethod: 'cash' | 'card' = 'card';

  recordPayment(): void {
    if (this.order.manualIdentifier !== undefined) this.newOrders.recordPayment(this.order.manualIdentifier, this.paymentMethod);
  }
}
