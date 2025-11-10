import { Injectable } from '@angular/core';
import { Cita } from '../models/cita.model';
import { MascotaService } from '../../mascotas/services/mascota.service';
import { Mascota } from '../../mascotas/models/mascota.model';

@Injectable({ providedIn: 'root' })
export class CitaService {
  private citas: Cita[] = [];

  constructor(private mascotaService: MascotaService) {
    const stored = localStorage.getItem('citas');
    if (stored) this.citas = JSON.parse(stored);
  }

  obtenerCitas(): Cita[] {
    return this.citas.sort((a, b) => a.fecha.localeCompare(b.fecha));
  }

  registrarCita(cita: Cita): void {
    const mascota = this.mascotaService.obtenerMascotas().find(m => m.id === cita.mascotaId);
    if (!mascota) throw new Error('Mascota no encontrada');

    cita.id = Date.now();
    cita.nombreMascota = mascota.nombre;
    cita.dueno = mascota.dueno;

    this.citas.push(cita);
    this.guardar();
  }

  editarCita(id: number, nuevaCita: Cita): void {
    const mascota = this.mascotaService.obtenerMascotas().find(m => m.id === nuevaCita.mascotaId);
    if (!mascota) throw new Error('Mascota no encontrada');

    const idx = this.citas.findIndex(c => c.id === id);
    if (idx > -1) {
      this.citas[idx] = {
        ...this.citas[idx],
        ...nuevaCita,
        nombreMascota: mascota.nombre,
        dueno: mascota.dueno
      };
      this.guardar();
    }
  }

  eliminarCita(id: number): void {
    this.citas = this.citas.filter(c => c.id !== id);
    this.guardar();
  }

  obtenerCitaPorId(id: number): Cita | undefined {
    return this.citas.find(c => c.id === id);
  }

  private guardar(): void {
    localStorage.setItem('citas', JSON.stringify(this.citas));
  }
}
