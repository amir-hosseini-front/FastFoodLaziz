import { Component, EventEmitter, Input, Output } from '@angular/core';
import { KitchenOrder } from '../../api/admin-kitchen.service';

@Component({
  selector: 'app-kitchen-order-card',
  templateUrl: './kitchen-order-card.component.html',
  styleUrl: './kitchen-order-card.component.css'
})
export class KitchenOrderCardComponent {
  @Input({ required: true }) order!: KitchenOrder;
  @Output() advanceOrder = new EventEmitter<KitchenOrder>();
}
