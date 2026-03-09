import { HttpParams } from "@angular/common/http";
import { FilterDTO } from "../../entities/filter.entity";
import { PaginatedResponse, PaginationDTO } from "../../entities/pagination.entity";

export function buildFilterParams(filters: FilterDTO | null): HttpParams {
  let params = new HttpParams();
  if (!filters) return params;

  if (filters.search) params = params.set('search', filters.search);
  if (filters.enabled !== null) params = params.set('enabled', String(filters.enabled));
  if (filters.orderBy) params = params.set('orderBy', filters.orderBy);
  if (filters.orderDesc) params = params.set('orderDesc', String(filters.orderDesc));

  return params;
}

export function buildPaginationParams(pagination: PaginationDTO | null): HttpParams {
  let params = new HttpParams();
  if (!pagination) return params;

  params = params.set('pageNumber', String(pagination.pageNumber));
  params = params.set('pageSize', String(pagination.pageSize));

  return params;
}

export function combineParams(filters: FilterDTO | null, pagination: PaginationDTO | null): HttpParams {
  let params = buildFilterParams(filters);
  const pageParams = buildPaginationParams(pagination);

  pageParams.keys().forEach(key => {
    params = params.set(key, pageParams.get(key)!);
  });

  return params;
}

export function mergePaginatedItems<T>(
  current: PaginatedResponse<T>,
  next: PaginatedResponse<T>,
  append: boolean
): PaginatedResponse<T> {

  if (!append) {
    return next;
  }

  return {
    ...next,
    items: [...current.items, ...next.items]
  };
}