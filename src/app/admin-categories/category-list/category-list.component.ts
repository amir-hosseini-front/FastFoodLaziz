import { Component, EventEmitter, Input, Output } from '@angular/core';
import { AdminCategory } from '../../api/admin-categories.service';

@Component({
  selector: 'app-category-list',
  templateUrl: './category-list.component.html',
  styleUrl: './category-list.component.css'
})
export class CategoryListComponent {
  @Input() categories: AdminCategory[] = [];
  @Output() edit = new EventEmitter<AdminCategory>();
  @Output() remove = new EventEmitter<AdminCategory>();
}
