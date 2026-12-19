import { isPlatformBrowser } from '@angular/common';
import { Component, OnInit, PLATFORM_ID, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthenticationService } from '../api/authentication.service';
import { OrderHistoryService, SampleOrder } from '../api/order-history.service';

@Component({ selector: 'app-order-success', imports: [RouterLink], templateUrl: './order-success.component.html', styleUrl: './order-success.component.css' })
export class OrderSuccessComponent implements OnInit {
  private readonly authentication = inject(AuthenticationService);
  private readonly history = inject(OrderHistoryService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly platformIdentifier = inject(PLATFORM_ID);
  order: SampleOrder | undefined;
  isReady = false;

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformIdentifier)) return;
    const customer = this.authentication.getCustomer();
    if (!customer) { this.router.navigate(['/authentication'], { queryParams: { returnTo: 'orders' } }); return; }
    this.history.load(customer.phoneNumber);
    const identifier = this.route.snapshot.paramMap.get('identifier');
    this.order = this.history.orders().find(item => item.identifier === identifier);
    this.isReady = true;
  }
}
