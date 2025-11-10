import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Mascota } from '../../models/mascota.model';

@Component({
  selector: 'app-mascota-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './mascota-list.component.html',
  styleUrls: ['./mascota-list.component.css']
})
export class MascotaListComponent {
  @Input() mascotas: Mascota[] = [];
  @Output() eliminar = new EventEmitter<number>();
  @Output() editar = new EventEmitter<Mascota>();

  editarMascota(m: Mascota) {
    this.editar.emit(m);
  }

  eliminarMascota(id: number) {
    this.eliminar.emit(id);
  }
}
