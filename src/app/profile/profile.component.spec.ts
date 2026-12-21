import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ProfileService } from '../api/profile.service';
import { ProfileComponent } from './profile.component';

describe('address editing', () => {
  it('stores address details and changes the default address', () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const profile = TestBed.inject(ProfileService);
    spyOn(profile, 'saveAddresses');
    const component = TestBed.runInInjectionContext(() => new ProfileComponent());
    component.customer = { phoneNumber: '09120000000', name: 'مشتری' };
    component.addresses = [{ identifier: 'old', title: 'خانه', address: 'خیابان اول', description: '', isDefault: true }];
    component.startAddress();
    component.addressType = 'محل کار';
    component.addressText = 'خیابان دوم';
    component.addressBuildingNumber = '۲۴';
    component.addressUnit = '۵';
    component.addressDescription = 'زنگ بزنید';
    component.addressIsDefault = true;
    component.saveAddress();

    expect(component.addresses[0].isDefault).toBeFalse();
    expect(component.addresses[1].isDefault).toBeTrue();
    expect(profile.formatAddress(component.addresses[1])).toBe('خیابان دوم، پلاک ۲۴، واحد ۵');
    component.startAddress(component.addresses[1]);
    expect(component.addressUnit).toBe('۵');
    expect(component.addressDescription).toBe('زنگ بزنید');
  });
});
