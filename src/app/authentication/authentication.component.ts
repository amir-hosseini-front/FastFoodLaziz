import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthenticationService } from '../api/authentication.service';

@Component({
  selector: 'app-authentication',
  imports: [FormsModule, RouterLink],
  templateUrl: './authentication.component.html',
  styleUrl: './authentication.component.css'
})
export class AuthenticationComponent {
  readonly authentication = inject(AuthenticationService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  phoneNumber = '';
  customerName = '';
  verificationCode = '';
  registration = false;
  awaitingVerification = false;
  errorMessage = '';

  normalizeDigits(value: string): string {
    return value.replace(/[۰-۹٠-٩]/g, digit => String('۰۱۲۳۴۵۶۷۸۹'.includes(digit) ? '۰۱۲۳۴۵۶۷۸۹'.indexOf(digit) : '٠١٢٣٤٥٦٧٨٩'.indexOf(digit)));
  }

  requestCode(): void {
    this.phoneNumber = this.normalizeDigits(this.phoneNumber).replace(/[\s-]/g, '');
    if (this.registration && !this.customerName.trim()) { this.errorMessage = 'لطفاً نام خود را وارد کنید.'; return; }
    if (!/^09\d{9}$/.test(this.phoneNumber)) { this.errorMessage = 'شماره موبایل را به شکل ۰۹۱۲۳۴۵۶۷۸۹ وارد کنید.'; return; }
    this.errorMessage = '';
    this.awaitingVerification = true;
  }

  confirmCode(): void {
    const code = this.normalizeDigits(this.verificationCode).trim();
    if (!this.authentication.verify(this.phoneNumber, this.customerName.trim(), code)) { this.errorMessage = 'کد تأیید درست نیست. دوباره تلاش کنید.'; return; }
    const destination = this.route.snapshot.queryParamMap.get('returnTo');
    this.router.navigate([destination === 'profile' ? '/profile' : destination === 'orders' ? '/profile/orders' : '/order-review']);
  }

  changeMode(): void { this.registration = !this.registration; this.errorMessage = ''; }
  editPhoneNumber(): void { this.awaitingVerification = false; this.verificationCode = ''; this.errorMessage = ''; }
}
