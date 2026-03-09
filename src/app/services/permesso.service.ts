import { HttpClient } from "@angular/common/http";
import { inject, Injectable, signal } from "@angular/core";
import { PaginatedResponse, PaginationDTO } from "../entities/pagination.entity";
import { Permesso } from "../entities/permesso.entity";
import { FilterDTO } from "../entities/filter.entity";
import { combineParams } from "../utils/helper/param.helper";

@Injectable({
  providedIn: 'root',
})
export class PermessoService {
  private http = inject(HttpClient);

  permessi = signal<PaginatedResponse<Permesso>>({
    items: [],
    pageNumber: 1,
    pageSize: 10,
    totalCount: 0,
    totalPages: 0
  });

  currentFilters = signal<FilterDTO | null>(null);
  currentPage = signal<PaginationDTO>({ pageNumber: 1, pageSize: 15 });

  loadPermessi(filters?: FilterDTO | null, pagination?: PaginationDTO | null) {
    if (filters !== undefined) this.currentFilters.set(filters);

    const targetPage = pagination ?? { pageNumber: 1, pageSize: 15 };

    const params = combineParams(this.currentFilters(), targetPage);
    this.http.get<PaginatedResponse<Permesso>>('http://localhost:5180/api/permesso/richieste', { params })
      .subscribe(res => {
        this.currentPage.set({ pageNumber: res.pageNumber, pageSize: res.pageSize });
        this.permessi.update(current => ({
          ...res,
          items: res.pageNumber === 1 ? res.items : [...current.items, ...res.items]
        }));
      });
  }

  loadPermessoById(id: number) {
    return this.http.get<Permesso>(`http://localhost:5180/api/permesso/${id}`);
  }
}