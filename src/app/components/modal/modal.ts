import { Component, TemplateRef, inject, input, output } from '@angular/core';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { AuthService } from '../../services/auth.service';


@Component({
	selector: 'ngbd-modal-basic',
	standalone: true,
	template: `
    <button class="btn btn-primary" (click)="open(content)">{{ buttonTitle() }}</button>

    <ng-template #content let-modal>
      <div class="modal-header">
        <button type="button" class="btn-close" aria-label="Close" (click)="close()"></button>
      </div>
      <div class="modal-body">
        <ng-content></ng-content>
      </div>
    </ng-template>
  `,
})
export class NgbdModalBasic {
	private modalService = inject(NgbModal);
	private modalRef?: NgbModalRef;
	private auth = inject(AuthService);

	opened = output<void>();
	closed = output<void>();
	buttonTitle = input<string>('Open Modal');

	open(content: TemplateRef<any>) {
		this.opened.emit();
		// Remove focus from any button or input outside the modal
		(document.activeElement as HTMLElement)?.blur();
		this.modalRef = this.modalService.open(content, { ariaLabelledBy: 'modal-title' });

		// Subscribe to isAuthenticated$ to auto-close modal if user logs out or token expires
		const sub = this.auth.isAuthenticated$.subscribe(auth => {
			if (!auth) {
				this.modalRef?.close(); // auto-close modal
			}
		});

		// Clean up subscription when modal closes or is dismissed
		this.modalRef.result.finally(() => sub.unsubscribe());
	}

	close() {
		this.closed.emit();
		this.modalRef?.close();
	}
}



