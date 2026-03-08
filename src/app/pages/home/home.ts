import { Component, inject, OnInit, signal } from '@angular/core';
import { PermessoService } from '../../services/permesso.service';
import { FilterDTO } from '../../entities/filter.entity';
import { FilterComponent } from "../../components/filter.component/filter.component";
import { GenericTableComponent } from "../../components/generic-table.component/generic-table.component";
import { Permesso } from '../../entities/permesso.entity';
import { DatePipe, NgClass } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { Modal } from 'bootstrap';
@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
  imports: [FilterComponent, GenericTableComponent, NgClass, DatePipe],
})
export class Home {
  private datePipe = inject(DatePipe);
  private router = inject(Router)
   selectedPermesso = signal<Permesso | null>(null);

  getRowClass = (p: Permesso) => p.rowEnabled ? '' : 'table-secondary';
  trackBy = (p: Permesso) => p.richiestaId;
  columns = [
    { header: 'Data Inizio', value: (p: Permesso) => this.datePipe.transform(p.dataInizio, 'mediumDate') },
    { header: 'Data Fine', value: (p: Permesso) => this.datePipe.transform(p.dataFine, 'mediumDate') },
    { header: 'Ora Inizio', value: (p: Permesso) => p.oraInizio },
    { header: 'Ora Fine', value: (p: Permesso) => p.oraFine },
    { header: 'Categoria', value: (p: Permesso) => p.categoria },
    // { header: 'Stato', value: (p: Permesso) => p.stato },
    {
      header: 'Stato',
      value: (p: Permesso) => p.stato,
      align: 'center',
      badge: (p: Permesso) => ({
        'approvato': { icon: 'bi-check-circle-fill', cssClass: 'text-success fs-5' },
        'rifiutato': { icon: 'bi-x-circle-fill', cssClass: 'text-danger fs-5' },
        'attesa': { icon: 'bi-question-circle-fill', cssClass: 'text-secondary fs-5' },
      }[p.stato?.toLowerCase()] ?? { icon: 'bi-question-circle', cssClass: 'text-muted' }),

    },
    { header: 'Motivazione', value: (p: Permesso) => p.motivazione },
    { header: 'Data Valutazione', value: (p: Permesso) => this.datePipe.transform(p.dataValutazione, 'mediumDate') },
    { header: 'Valutatore', value: (p: Permesso) => p.userIdentityValutazioneId },
  ];

  private pSrv = inject(PermessoService);

  permessi = this.pSrv.permessi;

  ngOnInit() {
    this.pSrv.loadPermessi();
  }

  handleForm(filters: FilterDTO) {
    this.pSrv.loadPermessi(filters, { pageNumber: 1, pageSize: 10 });
  }

  loadNextPage() {
    const current = this.pSrv.currentPage(); // <-- usa currentPage dal service
    this.pSrv.loadPermessi(undefined, { pageNumber: current.pageNumber + 1, pageSize: current.pageSize });
  }

  handleReset() {
    this.pSrv.loadPermessi(null, { pageNumber: 1, pageSize: 10 });
  }

  goToDetails(p: Permesso) {
    this.router.navigate([p.richiestaId], { state: { permesso: p } });
  }
  deleteRequest(id: number) { console.log('delete', id); }
  // approveRequest(id: number) { console.log('update', id); }
  rifiutaRequest(id: number) { console.log('rifiuta', id); }

   private modal: Modal | null = null;

  ngAfterViewInit() {
    this.modal = new Modal(document.getElementById('editModal')!);
  }

  approveRequest(id: number) {
    // this.selectedId.set(id);
    this.modal?.show();
  }

  openEdit(id: number) {
  const p = this.permessi().items.find(x => x.richiestaId === id) ?? null;
  this.selectedPermesso.set(p);
  this.modal?.show();
}

  closeModal() {
    this.modal?.hide();
  }
}