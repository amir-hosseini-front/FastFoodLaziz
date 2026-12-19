import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SelectionGroup, SelectionGroupDraft } from '../../api/admin-selection-groups.service';

@Component({
  selector: 'app-selection-group-form',
  imports: [FormsModule],
  templateUrl: './selection-group-form.component.html',
  styleUrl: './selection-group-form.component.css'
})
export class SelectionGroupFormComponent {
  @Output() closeForm = new EventEmitter<void>();
  @Output() saveGroup = new EventEmitter<SelectionGroupDraft>();
  @Input() set group(group: SelectionGroup | null) {
    this.editing = group !== null;
    this.draft = group
      ? { title: group.title, selectionType: group.selectionType, maximumSelections: group.maximumSelections, required: group.required, active: group.active, options: group.options.map(option => ({ ...option })) }
      : { title: '', selectionType: 'single', maximumSelections: 1, required: true, active: true, options: [{ title: '', price: 0 }] };
  }
  editing = false;
  draft: SelectionGroupDraft = { title: '', selectionType: 'single', maximumSelections: 1, required: true, active: true, options: [{ title: '', price: 0 }] };

  changeSelectionType(): void {
    if (this.draft.selectionType === 'single') this.draft.maximumSelections = 1;
  }

  addOption(): void {
    this.draft.options.push({ title: '', price: 0 });
  }

  removeOption(index: number): void {
    this.draft.options.splice(index, 1);
  }

  submit(): void {
    const title = this.draft.title.trim();
    if (!title || !this.draft.options.length || this.draft.options.some(option => !option.title.trim() || option.price == null || option.price < 0) || !Number.isInteger(this.draft.maximumSelections) || this.draft.maximumSelections < 1) return;
    this.saveGroup.emit({ ...this.draft, title, options: this.draft.options.map(option => ({ ...option, title: option.title.trim() })) });
  }
}
