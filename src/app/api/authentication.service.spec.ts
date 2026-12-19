import { PLATFORM_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { AuthenticationService } from './authentication.service';

describe('AuthenticationService', () => {
  let authentication: AuthenticationService;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [{ provide: PLATFORM_ID, useValue: 'server' }] });
    authentication = TestBed.inject(AuthenticationService);
  });

  it('rejects incorrect codes and invalid phone numbers', () => {
    expect(authentication.verify('09123456789', '', '0000')).toBeFalse();
    expect(authentication.verify('123', '', '1234')).toBeFalse();
    expect(authentication.isLoggedIn()).toBeFalse();
  });

  it('starts a mock session after a valid verification', () => {
    expect(authentication.verify('09123456789', 'کاربر', '1234')).toBeTrue();
    expect(authentication.isLoggedIn()).toBeTrue();
  });
});
