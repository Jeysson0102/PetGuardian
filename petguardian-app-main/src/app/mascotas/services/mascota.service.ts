import { Injectable } from '@angular/core';
import { Mascota } from '../models/mascota.model';

@Injectable({
  providedIn: 'root'
})
export class MascotaService {
  private mascotas: Mascota[] = [];

  constructor() {
    localStorage.removeItem('mascotas'); // 💥 Borra datos antiguos

    const stored = localStorage.getItem('mascotas');
    if (stored) {
      this.mascotas = JSON.parse(stored);
    } else {
      this.mascotas = [
        { id: 1, nombre: 'Rocky', especie: 'Perro', edad: 4, dueno: 'Carlos Fernández' },
        { id: 2, nombre: 'Mia', especie: 'Gato', edad: 2, dueno: 'Lucía Vargas' },
        { id: 3, nombre: 'Coco', especie: 'Perico', edad: 1, dueno: 'Luis Ramírez' },
        { id: 4, nombre: 'Nina', especie: 'Conejo', edad: 3, dueno: 'Karla Jiménez' },
        { id: 5, nombre: 'Max', especie: 'Tortuga', edad: 5, dueno: 'Rebeca Torres' }
      ];
      // Guardar en localStorage para persistencia
      localStorage.setItem('mascotas', JSON.stringify(this.mascotas));
    }
  }

  /** 🔹 Obtener lista completa de mascotas */
  obtenerMascotas(): Mascota[] {
    return [...this.mascotas];
  }

  /** 🔹 Registrar una nueva mascota */
  registrarMascota(mascota: Mascota): void {
    mascota.id = Date.now();
    this.mascotas.push(mascota);
    localStorage.setItem('mascotas', JSON.stringify(this.mascotas));
  }

  /** 🔹 Eliminar una mascota por ID */
  eliminarMascota(id: number): void {
    this.mascotas = this.mascotas.filter(m => m.id !== id);
    localStorage.setItem('mascotas', JSON.stringify(this.mascotas));
  }

  /** 🔹 Alias usado por otros módulos (como Historial) */
  obtenerTodos(): Mascota[] {
    return this.obtenerMascotas();
  }

  actualizarMascota(mascota: Mascota): void {
  const index = this.mascotas.findIndex(m => m.id === mascota.id);
  if (index !== -1) {
    this.mascotas[index] = mascota;
    localStorage.setItem('mascotas', JSON.stringify(this.mascotas));
  }
}

}
