import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AdminCategory, AdminCategoryDraft } from '../../api/admin-categories.service';

@Component({
  selector: 'app-category-form',
  imports: [FormsModule],
  templateUrl: './category-form.component.html',
  styleUrl: './category-form.component.css'
})
export class CategoryFormComponent {
  @Output() closeForm = new EventEmitter<void>();
  @Output() saveCategory = new EventEmitter<AdminCategoryDraft>();
  @Input() set category(category: AdminCategory | null) {
    this.editing = category !== null;
    this.draft = category
      ? { title: category.title, description: category.description, active: category.active, image: category.image, emoji: category.emoji, group: category.group }
      : { title: '', description: '', active: true, image: '', emoji: '🍽️', group: 'main' };
  }
  editing = false;
  draft: AdminCategoryDraft = { title: '', description: '', active: true, image: '', emoji: '🍽️', group: 'main' };
  imageError = '';

  selectImage(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      this.imageError = 'لطفاً یک فایل تصویری انتخاب کنید.';
      return;
    }
    this.imageError = '';
    const reader = new FileReader();
    reader.onload = () => { this.draft.image = typeof reader.result === 'string' ? reader.result : ''; };
    reader.readAsDataURL(file);
  }

  submit(): void {
    const title = this.draft.title.trim();
    if (!title) return;
    this.saveCategory.emit({ ...this.draft, title, description: this.draft.description.trim() });
  }
}
