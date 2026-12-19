import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ManagedOrder } from '../../api/admin-orders.service';
import { KitchenOrderStatus } from '../../api/admin-kitchen.service';
import { orderStatuses } from '../order-status';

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
}
