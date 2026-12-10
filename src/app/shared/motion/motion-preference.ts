import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class MotionPreference {
  private readonly pausedState = signal(false);
  readonly paused = this.pausedState.asReadonly();

  toggle(): void {
    this.pausedState.update((paused) => !paused);
  }
}
