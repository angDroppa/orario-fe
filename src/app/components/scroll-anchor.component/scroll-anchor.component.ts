import { Component, output, viewChild, ElementRef, afterRenderEffect, OnDestroy, input } from '@angular/core';

@Component({
  selector: 'app-scroll-anchor-component',
  template: `<div #anchor></div>`,
})
export class ScrollAnchorComponent implements OnDestroy {
  hasMore = input.required<boolean>();
  loadMore = output<void>();
  
  private anchor = viewChild<ElementRef>('anchor');
  private observer!: IntersectionObserver;

  constructor() {
    afterRenderEffect(() => {
      const el = this.anchor()?.nativeElement;
      if (!el) return;

      this.observer?.disconnect();

      this.observer = new IntersectionObserver(entries => {
        if (!entries[0].isIntersecting) return;
        if (this.hasMore()) {
          this.loadMore.emit();
        }
      });

      this.observer.observe(el);
    });
  }

  ngOnDestroy() {
    this.observer?.disconnect();
  }
}