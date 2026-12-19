import { AdminRolesService } from './admin-roles.service';

describe('AdminRolesService', () => {
  let service: AdminRolesService;

  beforeEach(() => { service = new AdminRolesService(); });

  it('keeps changes to one role separate from other roles', () => {
    const cashierPermissions = service.getPermissions('cashier');
    const managerSettings = service.getPermissions('manager').find(permission => permission.section === 'settings');
    cashierPermissions.find(permission => permission.section === 'settings')!.view = true;
    service.savePermissions('cashier', cashierPermissions);
    expect(service.getPermissions('cashier').find(permission => permission.section === 'settings')?.view).toBeTrue();
    expect(service.getPermissions('manager').find(permission => permission.section === 'settings')).toEqual(managerSettings);
  });

  it('does not change saved permissions when a draft is edited', () => {
    const draft = service.getPermissions('cashier');
    draft[0].view = false;
    expect(service.getPermissions('cashier')[0].view).toBeTrue();
    service.savePermissions('cashier', draft);
    draft[0].view = true;
    expect(service.getPermissions('cashier')[0].view).toBeFalse();
  });
});
