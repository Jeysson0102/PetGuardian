import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HistorialDetalleComponent } from './components/historial-detalle/historial-detalle.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@NgModule({
  imports: [CommonModule, FormsModule, ReactiveFormsModule, HistorialDetalleComponent]
})
export class HistorialModule {}
