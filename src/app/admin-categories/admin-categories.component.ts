import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AdminCategoriesService, AdminCategory, AdminCategoryDraft } from '../api/admin-categories.service';
import { AdminIconsComponent } from '../admin-dashboard/admin-icons/admin-icons.component';
import { AdminSidebarComponent } from '../admin-dashboard/admin-sidebar/admin-sidebar.component';
import { AdminMobileHeaderComponent } from '../admin-dashboard/admin-mobile-header/admin-mobile-header.component';
import { CategoryFormComponent } from './category-form/category-form.component';
import { CategoryListComponent } from './category-list/category-list.component';

@Component({
  selector: 'app-admin-categories',
  imports: [FormsModule, AdminIconsComponent, AdminSidebarComponent, AdminMobileHeaderComponent, CategoryFormComponent, CategoryListComponent],
  templateUrl: './admin-categories.component.html',
  styleUrl: './admin-categories.component.css'
})
export class AdminCategoriesComponent {
  readonly categoriesService = inject(AdminCategoriesService);
  readonly search = signal('');
  readonly status = signal('all');
  readonly filteredCategories = computed(() => this.categoriesService.categories().filter(category => {
    const matchesSearch = category.title.includes(this.search().trim());
    const matchesStatus = this.status() === 'all' || category.active === (this.status() === 'active');
    return matchesSearch && matchesStatus;
  }));
  menuOpen = false;
  formOpen = false;
  editingCategory: AdminCategory | null = null;
  categoryToRemove: AdminCategory | null = null;

  openForm(category: AdminCategory | null = null): void {
    this.editingCategory = category;
    this.formOpen = true;
  }

  saveCategory(draft: AdminCategoryDraft): void {
    this.categoriesService.save(draft, this.editingCategory?.identifier);
    this.formOpen = false;
  }

  removeCategory(): void {
    if (this.categoryToRemove) this.categoriesService.remove(this.categoryToRemove.identifier);
    this.categoryToRemove = null;
  }
}
