import { Component, inject, NgModule, output, signal } from '@angular/core';
import { FilterDTO } from '../../entities/filter.entity';
import { FormBuilder, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-filter-component',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './filter.component.html',
  styleUrl: './filter.component.css',
})
export class FilterComponent {
    protected fg = inject(FormBuilder);
    sendFrom = output<FilterDTO>();
    sendReset = output();

    form = this.fg.group({
      search: new FormControl<string | null>(null),
      enabled: new FormControl<boolean | null>(null),
      order: new FormControl<boolean | null>(null)
    })

    submit() {
    if (this.form.valid) {
      // const formData = this.form.value;
      const formData = this.form.getRawValue();
      this.sendFrom.emit(formData);
      // this.resetForm();
    }
  }

   resetForm() {
    this.sendReset.emit();
    this.form.reset();
  }

}