import { Component, EventEmitter, Input, Output, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CitaService } from '../../services/cita.service';
import { MascotaService } from '../../../mascotas/services/mascota.service';
import { Mascota } from '../../../mascotas/models/mascota.model';
import { Cita } from '../../models/cita.model';

@Component({
  selector: 'app-cita-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './cita-form.component.html',
  styleUrls: ['./cita-form.component.css']
})
export class CitaFormComponent implements OnChanges {
  @Input() citaEditar?: Cita;
  @Output() citaGuardada = new EventEmitter<void>();

  citaForm: FormGroup;
  mascotas: Mascota[] = [];
  modoEdicion = false;

  constructor(
    private fb: FormBuilder,
    private citaService: CitaService,
    private mascotaService: MascotaService
  ) {
    this.citaForm = this.fb.group({
      mascotaId: ['', Validators.required],
      fecha: ['', Validators.required],
      hora: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.mascotas = this.mascotaService.obtenerMascotas();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['citaEditar'] && this.citaEditar) {
      this.modoEdicion = true;
      this.citaForm.patchValue({
        mascotaId: this.citaEditar.mascotaId,
        fecha: this.citaEditar.fecha,
        hora: this.citaEditar.hora
      });
    }
  }

  onSubmit(): void {
    if (this.citaForm.invalid) {
      alert('⚠️ Por favor completa todos los campos.');
      return;
    }

    const raw = this.citaForm.value;
    const cita: Cita = {
      id: this.citaEditar?.id,
      mascotaId: Number(raw.mascotaId),
      fecha: raw.fecha!,
      hora: raw.hora!,
      nombreMascota: '',
      dueno: ''
    };

    try {
      if (this.modoEdicion && this.citaEditar?.id) {
        this.citaService.editarCita(this.citaEditar.id, cita);
        alert('✏️ Cita actualizada correctamente');
      } else {
        this.citaService.registrarCita(cita);
        alert('✅ Cita registrada correctamente');
      }
    } catch (error) {
      alert('❌ Error: ' + (error as Error).message);
    }

    this.citaForm.reset();
    this.modoEdicion = false;
    this.citaEditar = undefined;
    this.citaGuardada.emit();
  }
}
