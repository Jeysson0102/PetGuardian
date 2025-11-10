import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MascotaFormComponent } from '../mascota-form/mascota-form.component';
import { MascotaListComponent } from '../mascota-list/mascota-list.component';
import { MascotaService } from '../../services/mascota.service';
import { Mascota } from '../../models/mascota.model';

@Component({
  selector: 'app-mascotas-page',
  standalone: true,
  imports: [CommonModule, MascotaFormComponent, MascotaListComponent],
  templateUrl: './mascotas-page.component.html',
  styleUrls: ['./mascotas-page.component.css']
})
export class MascotasPageComponent {
  mascotas: Mascota[] = [];
  mascotaSeleccionada: Mascota | null = null;

  constructor(private mascotaService: MascotaService) {
    this.actualizarLista();
  }

  actualizarLista() {
    this.mascotas = this.mascotaService.obtenerMascotas();
  }

  onRegistrada() {
    this.actualizarLista();
    this.mascotaSeleccionada = null;
  }

  onEliminar(id: number) {
    if (confirm('¿Deseas eliminar esta mascota?')) {
      this.mascotaService.eliminarMascota(id);
      this.actualizarLista();
    }
  }

  onEditar(mascota: Mascota) {
    this.mascotaSeleccionada = { ...mascota };
  }
}
