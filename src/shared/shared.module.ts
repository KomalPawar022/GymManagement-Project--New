
import { NgModule } from '@angular/core';
import { CustomFormComponent } from './custom-form/custom-form.component';
import { TableComponent } from './table/table.component';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';

@NgModule({
  imports: [
   CommonModule,
   ReactiveFormsModule
  ],
  exports: [
    CustomFormComponent,
    TableComponent
  ],
  declarations: [
    CustomFormComponent,
    TableComponent
  ],
})
export class SharedModule {}
