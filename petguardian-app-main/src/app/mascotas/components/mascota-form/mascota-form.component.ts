import { Component, Output, EventEmitter, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { MascotaService } from '../../services/mascota.service';
import { Mascota } from '../../models/mascota.model';

@Component({
  selector: 'app-mascota-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './mascota-form.component.html',
  styleUrls: ['./mascota-form.component.css']
})
export class MascotaFormComponent implements OnChanges {
  @Input() mascotaEditada: Mascota | null = null;
  @Output() registrada = new EventEmitter<void>();

  mascota: Mascota = { nombre: '', especie: '', edad: 0, dueno: '' };
  mensaje: string = '';
  esExito: boolean = false;
  modoEdicion: boolean = false;

  constructor(private mascotaService: MascotaService) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['mascotaEditada'] && this.mascotaEditada) {
      this.mascota = { ...this.mascotaEditada };
      this.modoEdicion = true;
    }
  }

  guardar(formMascota: NgForm): void {
    if (formMascota.invalid) {
      this.mensaje = '⚠️ Por favor, completa todos los campos correctamente.';
      this.esExito = false;
      this.mostrarMensajeTemporal();
      return;
    }

    if (this.mascota.id) {
      // 🔄 Actualizar mascota existente
      this.mascotaService.actualizarMascota(this.mascota);
      this.mensaje = `💾 Mascota "${this.mascota.nombre}" actualizada correctamente.`;
      this.esExito = true;
      this.modoEdicion = false;
    } else {
      // 🟢 Registrar nueva mascota
      this.mascotaService.registrarMascota({ ...this.mascota });
      this.mensaje = `✅ Mascota "${this.mascota.nombre}" registrada correctamente.`;
      this.esExito = true;
    }

    this.registrada.emit();
    this.mostrarMensajeTemporal();
    this.limpiar();
    formMascota.resetForm();
  }

  limpiar(): void {
    this.mascota = { nombre: '', especie: '', edad: 0, dueno: '' };
    this.modoEdicion = false;
  }

  private mostrarMensajeTemporal(): void {
    setTimeout(() => {
      this.mensaje = '';
    }, 3000);
  }
}
