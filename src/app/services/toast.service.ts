import { Injectable, signal } from '@angular/core';

export interface Toast {
  text: string;
  classname?: string;
  delay?: number;
}

@Injectable({ providedIn: 'root' })
export class ToastService {

  private _toasts = signal<Toast[]>([]);
  readonly toasts = this._toasts.asReadonly();

  show(text: string, options: Partial<Toast> = {}) {
    this._toasts.update(toasts => [
      ...toasts,
      { text, ...options }
    ]);
  }

  remove(toast: Toast) {
    this._toasts.update(toasts =>
      toasts.filter(t => t !== toast)
    );
  }
}