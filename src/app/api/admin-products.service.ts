import { Injectable, inject } from '@angular/core';
import { CatalogService } from './catalog.service';

export interface AdminProduct {
  identifier: number;
  title: string;
  categoryIdentifier: number;
  price: number;
  description: string;
  active: boolean;
  image: string;
  selectionGroupIdentifiers: number[];
}
export type AdminProductDraft = Omit<AdminProduct, 'identifier'>;

@Injectable({ providedIn: 'root' })
export class AdminProductsService {
  private readonly catalog = inject(CatalogService);
  readonly products = this.catalog.products;
  save(draft: AdminProductDraft, identifier?: number): void { this.catalog.saveProduct(draft, identifier); }
  remove(identifier: number): void { this.catalog.removeProduct(identifier); }
}
