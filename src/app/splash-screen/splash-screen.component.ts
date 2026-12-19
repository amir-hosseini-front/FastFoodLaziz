import { Component, OnDestroy, afterNextRender, signal } from '@angular/core';

@Component({
  selector: 'app-splash-screen',
  templateUrl: './splash-screen.component.html',
  styleUrl: './splash-screen.component.css'
})
export class SplashScreenComponent implements OnDestroy {
  readonly visible = signal(true);
  private dismissalTimer?: ReturnType<typeof setTimeout>;

  constructor() {
    afterNextRender(() => {
      this.dismissalTimer = setTimeout(() => this.visible.set(false), 2500);
    });
  }

  ngOnDestroy(): void {
    if (this.dismissalTimer) clearTimeout(this.dismissalTimer);
  }
}
