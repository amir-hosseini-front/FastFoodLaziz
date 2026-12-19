import { Component, EventEmitter, Input, Output } from '@angular/core';
import { SelectionGroup } from '../../api/admin-selection-groups.service';

@Component({
  selector: 'app-selection-group-list',
  templateUrl: './selection-group-list.component.html',
  styleUrl: './selection-group-list.component.css'
})
export class SelectionGroupListComponent {
  @Input() groups: SelectionGroup[] = [];
  @Output() edit = new EventEmitter<SelectionGroup>();
  @Output() remove = new EventEmitter<SelectionGroup>();
  openActions: number | null = null;
}
