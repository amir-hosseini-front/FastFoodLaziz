import { Component, EventEmitter, HostListener, Input, Output } from '@angular/core';
import { MenuCategory } from '../../api/menu.service';
import { RouterLink } from '@angular/router';

@Component({ selector: 'app-home-categories', imports: [RouterLink], templateUrl: './home-categories.component.html', styleUrl: './home-categories.component.css' })
export class HomeCategoriesComponent {
  @Input({ required: true }) categories: MenuCategory[] = [];
  @Input() selectedCategory = 'all';
  @Output() categorySelected = new EventEmitter<string>();

  private scrollContainer: HTMLElement | null = null;
  private pointerStart = 0;
  private scrollStart = 0;
  private dragging = false;

  @HostListener('pointerdown', ['$event'])
  startDragging(event: PointerEvent): void {
    if (event.pointerType !== 'mouse' || event.button !== 0 || !(event.target instanceof Element)) return;
    this.scrollContainer = event.target.closest<HTMLElement>('.categories');
    if (!this.scrollContainer) return;
    this.pointerStart = event.clientX;
    this.scrollStart = this.scrollContainer.scrollLeft;
    this.dragging = false;
  }

  @HostListener('pointermove', ['$event'])
  dragCategories(event: PointerEvent): void {
    if (!this.scrollContainer) return;
    const distance = event.clientX - this.pointerStart;
    if (!this.dragging && Math.abs(distance) > 5) {
      this.dragging = true;
      this.scrollContainer.setPointerCapture(event.pointerId);
    }
    if (this.dragging) {
      event.preventDefault();
      this.scrollContainer.scrollLeft = this.scrollStart - distance;
    }
  }

  @HostListener('document:pointerup')
  @HostListener('document:pointercancel')
  stopDragging(): void {
    this.scrollContainer = null;
    this.dragging = false;
  }
}
