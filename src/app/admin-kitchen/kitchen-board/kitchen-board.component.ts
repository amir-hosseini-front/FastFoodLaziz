import { Component, inject } from '@angular/core';
import { AdminKitchenService, KitchenOrderStatus } from '../../api/admin-kitchen.service';
import { KitchenOrderCardComponent } from '../kitchen-order-card/kitchen-order-card.component';

@Component({
  selector: 'app-kitchen-board',
  imports: [KitchenOrderCardComponent],
  templateUrl: './kitchen-board.component.html',
  styleUrl: './kitchen-board.component.css'
})
export class KitchenBoardComponent {
  readonly kitchen = inject(AdminKitchenService);
  readonly columns: { status: KitchenOrderStatus; title: string; icon: string }[] = [
    { status: 'new', title: 'جدید', icon: '▤' },
    { status: 'preparing', title: 'در حال آماده‌سازی', icon: '♧' },
    { status: 'ready', title: 'آماده', icon: '♧' },
    { status: 'delivered', title: 'تحویل‌شده', icon: '✓' }
  ];
  selectedStatus: KitchenOrderStatus = 'new';

  ordersFor(status: KitchenOrderStatus) {
    return this.kitchen.orders().filter(order => order.status === status);
  }

  count(status: KitchenOrderStatus): number {
    return this.ordersFor(status).length;
  }
}
