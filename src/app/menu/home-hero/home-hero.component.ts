import { Component, DestroyRef, afterNextRender, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({ selector: 'app-home-hero', imports: [RouterLink], templateUrl: './home-hero.component.html', styleUrl: './home-hero.component.css' })
export class HomeHeroComponent {
  readonly activeBanner = signal(0);

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const interval = setInterval(() => this.activeBanner.update(banner => (banner + 1) % 2), 6000);
      destroyRef.onDestroy(() => clearInterval(interval));
    });
  }
}
