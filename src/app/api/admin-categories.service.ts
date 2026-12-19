import { Injectable, inject } from '@angular/core';
import { CatalogService } from './catalog.service';

export interface AdminCategory {
  identifier: number;
  title: string;
  description: string;
  productCount: number;
  active: boolean;
  image: string;
  emoji: string;
  group?: 'main' | 'extra';
}
export type AdminCategoryDraft = Omit<AdminCategory, 'identifier' | 'productCount'>;

@Injectable({ providedIn: 'root' })
export class AdminCategoriesService {
  private readonly catalog = inject(CatalogService);
  readonly categories = this.catalog.categories;
  save(draft: AdminCategoryDraft, identifier?: number): void { this.catalog.saveCategory(draft, identifier); }
  remove(identifier: number): void { this.catalog.removeCategory(identifier); }
}
