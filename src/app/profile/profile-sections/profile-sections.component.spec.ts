import { TestBed } from '@angular/core/testing';
import { AuthenticationService } from '../../api/authentication.service';
import { ProfileSectionsComponent } from './profile-sections.component';

describe('profile sections', () => {
  it('preserves existing account data when saving the name and email', () => {
    const authentication = TestBed.inject(AuthenticationService);
    spyOn(authentication, 'saveCustomer');
    const component = TestBed.runInInjectionContext(() => new ProfileSectionsComponent());
    component.customer = { phoneNumber: '09120000000', name: 'علی رضایی', birthDate: '۱۳۷۰/۰۱/۰۱' };
    component.ngOnChanges();
    component.customerLastName = 'محمدی';
    component.customerEmail = 'ali@example.com';
    component.saveAccount();

    expect(authentication.saveCustomer).toHaveBeenCalledWith(jasmine.objectContaining({ name: 'علی محمدی', email: 'ali@example.com', birthDate: '۱۳۷۰/۰۱/۰۱' }));
  });

  it('explains that a support message is not sent without a server', () => {
    const component = TestBed.runInInjectionContext(() => new ProfileSectionsComponent());
    component.supportMessage = 'درخواست راهنمایی';
    component.sendMessage();
    expect(component.feedback).toContain('ارسال یا ذخیره نشده');
  });
});
