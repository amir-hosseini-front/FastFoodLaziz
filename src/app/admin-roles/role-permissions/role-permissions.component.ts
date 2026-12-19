import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RolePermission } from '../../api/admin-roles.service';

@Component({
  selector: 'app-role-permissions',
  imports: [FormsModule],
  templateUrl: './role-permissions.component.html',
  styleUrl: './role-permissions.component.css'
})
export class RolePermissionsComponent {
  @Input({ required: true }) permissions: RolePermission[] = [];
  @Output() permissionChanged = new EventEmitter<void>();
}
