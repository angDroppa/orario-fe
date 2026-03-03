import { Directive, inject, Input, OnDestroy, OnInit, TemplateRef, ViewContainerRef } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { Subject, takeUntil } from 'rxjs';

@Directive({
  selector: '[ifRole]',
})
export class IfRoleDirective implements OnInit, OnDestroy {

  protected authSrv = inject(AuthService);
  protected viewContainer = inject(ViewContainerRef);
  protected templatedRef = inject<TemplateRef<any>>(TemplateRef)

  protected destroyed$ = new Subject<void>();


  @Input('ifRole') role: string = '';

  ngOnInit() {
    this.authSrv.currentUser$
      .pipe(
        takeUntil(this.destroyed$)
      )
      .subscribe(user => {
        if (user?.role === this.role) {
          this.viewContainer.createEmbeddedView(this.templatedRef);
        } else {
          this.viewContainer.clear();
        }

      });
  }


  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }
}
