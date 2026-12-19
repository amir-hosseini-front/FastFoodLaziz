import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AdminSelectionGroupsService, SelectionGroup, SelectionGroupDraft } from '../api/admin-selection-groups.service';
import { AdminIconsComponent } from '../admin-dashboard/admin-icons/admin-icons.component';
import { AdminSidebarComponent } from '../admin-dashboard/admin-sidebar/admin-sidebar.component';
import { AdminMobileHeaderComponent } from '../admin-dashboard/admin-mobile-header/admin-mobile-header.component';
import { SelectionGroupFormComponent } from './selection-group-form/selection-group-form.component';
import { SelectionGroupListComponent } from './selection-group-list/selection-group-list.component';

@Component({
  selector: 'app-admin-selection-groups',
  imports: [FormsModule, AdminIconsComponent, AdminSidebarComponent, AdminMobileHeaderComponent, SelectionGroupFormComponent, SelectionGroupListComponent],
  templateUrl: './admin-selection-groups.component.html',
  styleUrl: './admin-selection-groups.component.css'
})
export class AdminSelectionGroupsComponent {
  readonly groupsService = inject(AdminSelectionGroupsService);
  readonly search = signal('');
  readonly status = signal('all');
  readonly filteredGroups = computed(() => this.groupsService.groups().filter(group =>
    group.title.includes(this.search().trim()) && (this.status() === 'all' || group.active === (this.status() === 'active'))));
  menuOpen = false;
  formOpen = false;
  editingGroup: SelectionGroup | null = null;
  groupToRemove: SelectionGroup | null = null;

  openForm(group: SelectionGroup | null = null): void {
    this.editingGroup = group;
    this.formOpen = true;
  }

  saveGroup(draft: SelectionGroupDraft): void {
    this.groupsService.save(draft, this.editingGroup?.identifier);
    this.formOpen = false;
  }

  removeGroup(): void {
    if (this.groupToRemove) this.groupsService.remove(this.groupToRemove.identifier);
    this.groupToRemove = null;
  }
}
