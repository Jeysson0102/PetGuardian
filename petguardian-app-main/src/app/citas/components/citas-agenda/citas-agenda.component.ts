import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CitaService } from '../../services/cita.service';
import { Cita } from '../../models/cita.model';
import { CitaFormComponent } from '../cita-form/cita-form.component';

@Component({
  selector: 'app-citas-agenda',
  standalone: true,
  imports: [CommonModule, CitaFormComponent],
  templateUrl: './citas-agenda.component.html',
  styleUrls: ['./citas-agenda.component.css']
})
export class CitasAgendaComponent {
  citas: Cita[] = [];
  citaSeleccionada?: Cita;

  constructor(private citaService: CitaService) {}

  ngOnInit(): void {
    this.cargarCitas();
  }

  cargarCitas(): void {
    this.citas = this.citaService.obtenerCitas();
  }

  editarCita(cita: Cita): void {
    this.citaSeleccionada = { ...cita }; // Pasa copia al formulario
  }

  eliminarCita(id: number): void {
    if (confirm('¿Seguro que deseas eliminar esta cita?')) {
      this.citaService.eliminarCita(id);
      this.cargarCitas();
    }
  }

  onCitaGuardada(): void {
    this.citaSeleccionada = undefined;
    this.cargarCitas();
  }
}
