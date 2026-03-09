import { Component, computed, input, Input, output, Signal } from '@angular/core';
import { PaginatedResponse } from '../../entities/pagination.entity';
import { NgClass, NgFor, NgIf } from '@angular/common';

export interface ColumnDef<T> {
  header: string;
  field?: keyof T;
  value?: (item: T) => any;
  badge?: (item: T) => { icon: string; cssClass: string };
  align?: string;
  width?: string;
}
export interface ToggleAscDesc {
  col: keyof any; // o keyof T se vuoi ancora più specifico
  direction: boolean;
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
  showEdit = input<boolean>(false);
  showDelete = input<boolean>(false);
  onDirection = output<ToggleAscDesc>();

  // tipizzato correttamente
  items = computed((): T[] => this.data()?.items ?? []);

  order: ToggleAscDesc = { col: '', direction: false };

  toggleDirection(col: keyof T) {

    if (this.order?.col === col) {
      this.order = { col, direction: !this.order.direction };
    } else {
      this.order = { col, direction: false };
    }

    this.onDirection.emit(this.order);
  }

}
