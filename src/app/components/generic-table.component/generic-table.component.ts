import { Component, computed, input, Input, output, Signal } from '@angular/core';
import { PaginatedResponse } from '../../entities/pagination.entity';
import { NgClass, NgFor, NgIf } from '@angular/common';

export interface ColumnDef<T> {
  header: string;
  value: (item: T) => any;
  badge?: (item: T) => { icon: string; cssClass: string };
  align?: string; // <-- deve essere string, non 'center' | 'start' | 'end'
}

@Component({
  selector: 'app-generic-table-component',
  imports: [NgClass],
  templateUrl: './generic-table.component.html',
  styleUrl: './generic-table.component.css',
})
export class GenericTableComponent<T> {
  trackBy = input.required<(item: T) => any>();
  rowClick = output<T>();
  columns = input<ColumnDef<T>[]>([]);
  data = input<PaginatedResponse<T> | null>();
  rowClass = input<(item: T) => string>();
  onDelete = output<any>();
  onUpdate = output<any>();
  items = computed(() => this.data()?.items ?? []);
  showActions = input<boolean>(false);
}
