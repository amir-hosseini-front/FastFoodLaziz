import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { StaffMember } from '../../api/admin-settings.service';

@Component({ selector: 'app-settings-user-form', imports: [FormsModule], templateUrl: './settings-user-form.component.html', styleUrl: './settings-user-form.component.css' })
export class SettingsUserFormComponent implements OnInit {
  @Input() member: StaffMember | null = null;
  @Input() error = '';
  @Output() cancel = new EventEmitter<void>();
  @Output() saved = new EventEmitter<StaffMember>();
  draft: StaffMember = { identifier: 0, name: '', phone: '', role: 'manager', active: true };
  ngOnInit(): void { if (this.member) this.draft = { ...this.member }; }
}
