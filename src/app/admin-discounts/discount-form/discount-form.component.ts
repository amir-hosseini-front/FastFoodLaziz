import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AdminDiscount, AdminDiscountsService, DiscountDraft } from '../../api/admin-discounts.service';

@Component({
  selector: 'app-discount-form',
  imports: [FormsModule],
  templateUrl: './discount-form.component.html',
  styleUrl: './discount-form.component.css'
})
export class DiscountFormComponent {
  readonly service = inject(AdminDiscountsService);
  @Output() closeForm = new EventEmitter<void>();
  @Output() saveDiscount = new EventEmitter<DiscountDraft>();
  @Input() set discount(discount: AdminDiscount | null) {
    this.identifier = discount?.identifier;
    this.used = discount?.used ?? 0;
    this.draft = discount ? { code: discount.code, type: discount.type, value: discount.value, minimum: discount.minimum, maximum: discount.maximum, expiry: discount.expiry, limit: discount.limit, active: discount.active } : { code: '', type: 'percentage', value: 0, minimum: 0, maximum: null, expiry: '', limit: null, active: true };
  }
  identifier?: number;
  used = 0;
  attempted = false;
  draft: DiscountDraft = { code: '', type: 'percentage', value: 0, minimum: 0, maximum: null, expiry: '', limit: null, active: true };

  get error(): string {
    if (!/^[A-Z0-9_-]+$/i.test(this.draft.code.trim())) return 'کد باید فقط شامل حروف انگلیسی، عدد، خط تیره یا زیرخط باشد.';
    if (this.service.codeExists(this.draft.code, this.identifier)) return 'این کد قبلاً ثبت شده است.';
    if (!Number.isFinite(this.draft.value) || this.draft.value <= 0 || (this.draft.type === 'percentage' && this.draft.value > 100)) return 'مقدار تخفیف معتبر وارد کنید.';
    if (!Number.isFinite(this.draft.minimum) || this.draft.minimum < 0 || (this.draft.type === 'percentage' && this.draft.maximum !== null && (!Number.isFinite(this.draft.maximum) || this.draft.maximum < 0))) return 'مبالغ باید صفر یا بیشتر باشند.';
    if (this.draft.limit !== null && (!Number.isInteger(this.draft.limit) || this.draft.limit < 1 || this.draft.limit < this.used)) return 'محدودیت استفاده باید عدد مثبت و حداقل برابر تعداد استفاده فعلی باشد.';
    return '';
  }
  submit(): void { this.attempted = true; if (!this.error) this.saveDiscount.emit(this.draft); }
}
