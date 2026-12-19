import { isPlatformBrowser } from '@angular/common';
import { Component, OnInit, PLATFORM_ID, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthenticationService } from '../../api/authentication.service';
import { ProfileService } from '../../api/profile.service';

@Component({ selector: 'app-home-header', imports: [RouterLink], templateUrl: './home-header.component.html', styleUrl: './home-header.component.css' })
export class HomeHeaderComponent implements OnInit {
  private readonly authentication = inject(AuthenticationService);
  private readonly profile = inject(ProfileService);
  private readonly platformIdentifier = inject(PLATFORM_ID);
  address = 'انتخاب یا مدیریت آدرس';

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformIdentifier)) return;
    const customer = this.authentication.getCustomer();
    if (!customer) return;
    const addresses = this.profile.getAddresses(customer.phoneNumber);
    const selectedAddress = addresses.find(item => item.isDefault) ?? addresses[0];
    if (selectedAddress) this.address = selectedAddress.address;
  }
}
