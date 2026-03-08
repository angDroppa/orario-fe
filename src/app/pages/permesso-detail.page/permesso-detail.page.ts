import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PermessoService } from '../../services/permesso.service';
import { Permesso } from '../../entities/permesso.entity';
import { DatePipe, NgClass } from '@angular/common';

@Component({
  selector: 'app-permesso-detail-page',
  imports: [DatePipe, NgClass],
  templateUrl: './permesso-detail.page.html',
  styleUrl: './permesso-detail.page.css',
})
export class PermessoDetailPage implements OnInit {
  private router = inject(Router);
  private pSrv = inject(PermessoService);
  private route = inject(ActivatedRoute);

  permesso = signal<Permesso | null>(history.state.permesso ?? null);

  ngOnInit() {
    if (!this.permesso()) {
      const id = this.route.snapshot.paramMap.get('id');
      this.pSrv.loadPermessoById(Number(id)).subscribe(p => this.permesso.set(p));
    }
  }
}