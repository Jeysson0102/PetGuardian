import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HistorialService } from '../../services/historial.service';
import { Historial } from '../../models/historial.model';
import { MascotaService } from '../../../mascotas/services/mascota.service';
import { Mascota } from '../../../mascotas/models/mascota.model';

@Component({
  selector: 'app-historial-detalle',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './historial-detalle.component.html',
  styleUrls: ['./historial-detalle.component.css']
})
export class HistorialDetalleComponent implements OnInit {
  historiales: Historial[] = [];
  historialesFiltrados: Historial[] = [];
  filtro = '';

  mostrandoFormulario = false;
  editando: Historial | null = null;

  nuevoHistorial: Historial = new Historial(0, 0, '', '', '', '', '', '');

  mascotas: Mascota[] = [];

  constructor(
    private historialService: HistorialService,
    private mascotaService: MascotaService
  ) {}

  ngOnInit() {
    this.cargarDatos();
  }

  cargarDatos() {
    // ✅ Carga mascotas y registros existentes
    this.mascotas = this.mascotaService.obtenerTodos();
    this.historiales = this.historialService.obtenerTodos();
    this.historialesFiltrados = [...this.historiales];
  }

  filtrar() {
    const term = this.filtro.toLowerCase();
    this.historialesFiltrados = this.historiales.filter(h =>
      h.mascota.toLowerCase().includes(term) ||
      h.dueno.toLowerCase().includes(term) ||
      h.diagnostico.toLowerCase().includes(term) ||
      h.tratamiento.toLowerCase().includes(term)
    );
  }

  abrirFormulario(historial?: Historial) {
    if (historial) {
      this.editando = { ...historial };
      this.nuevoHistorial = { ...historial };
    } else {
      this.editando = null;
      this.nuevoHistorial = new Historial(0, 0, '', '', '', '', '', '');
    }
    this.mostrandoFormulario = true;
  }

  guardar() {
    const mascotaSeleccionada = this.mascotas.find(m => m.id == this.nuevoHistorial.idMascota);
    if (!mascotaSeleccionada) {
      alert('⚠️ La mascota seleccionada no está registrada.');
      return;
    }

    this.nuevoHistorial.mascota = mascotaSeleccionada.nombre;
    this.nuevoHistorial.especie = mascotaSeleccionada.especie;
    this.nuevoHistorial.dueno = mascotaSeleccionada.dueno;

    if (this.editando) {
      this.historialService.actualizar(this.nuevoHistorial);
      alert('✅ Historial actualizado correctamente');
    } else {
      this.historialService.agregar(this.nuevoHistorial);
      alert('🩺 Historial registrado correctamente');
    }

    this.cerrarFormulario();
    this.cargarDatos(); // ✅ refresca la lista visual
  }

  eliminar(id: number) {
    if (confirm('¿Deseas eliminar este historial?')) {
      this.historialService.eliminar(id);
      this.cargarDatos();
    }
  }

  cerrarFormulario() {
    this.mostrandoFormulario = false;
    this.editando = null;
  }
}
