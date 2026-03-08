// paginated-response.ts
export interface PaginatedResponse<T> {
  items: T[];
  pageNumber: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
}

export interface PaginationDTO {
  pageNumber: number;
  pageSize: number;
}