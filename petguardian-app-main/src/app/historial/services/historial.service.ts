import { Injectable } from '@angular/core';
import { Historial } from '../models/historial.model';

@Injectable({
  providedIn: 'root'
})
export class HistorialService {
  private historiales: Historial[] = [];

  constructor() {
    const stored = localStorage.getItem('historiales');
    if (stored) {
      this.historiales = JSON.parse(stored);
    }
  }

  /** 🔹 Obtener todos los historiales */
  obtenerTodos(): Historial[] {
    return [...this.historiales];
  }

  /** 🔹 Agregar un nuevo historial */
  agregar(historial: Historial): void {
    historial.id = Date.now(); // genera ID único
    this.historiales.push(historial);
    this.guardar();
  }

  /** 🔹 Actualizar un historial existente */
  actualizar(historialActualizado: Historial): void {
    const index = this.historiales.findIndex(h => h.id === historialActualizado.id);
    if (index !== -1) {
      this.historiales[index] = { ...historialActualizado };
      this.guardar();
    }
  }

  /** 🔹 Eliminar un historial */
  eliminar(id: number): void {
    this.historiales = this.historiales.filter(h => h.id !== id);
    this.guardar();
  }

  private guardar(): void {
    localStorage.setItem('historiales', JSON.stringify(this.historiales));
  }
}
