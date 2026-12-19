import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ManagedOrder } from '../../api/admin-orders.service';
import { orderStatusTitle } from '../order-status';

@Component({
  selector: 'app-orders-list',
  templateUrl: './orders-list.component.html',
  styleUrl: './orders-list.component.css'
})
export class OrdersListComponent {
  @Input() orders: ManagedOrder[] = [];
  @Input() selectedIdentifier: string | null = null;
  @Output() selectOrder = new EventEmitter<ManagedOrder>();
  readonly statusTitle = orderStatusTitle;
}
